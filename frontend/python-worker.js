importScripts(
    "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"
);

let runtimePromise = loadPyodide();

self.onmessage = async function (event) {

    try {

        const pyodide = await runtimePromise;

        self.postMessage({
            type: "status",
            message: "Tracing Python execution..."
        });

        pyodide.globals.set(
            "student_code",
            event.data.code
        );

        const result = await pyodide.runPythonAsync(`
import sys
import json
import io
import contextlib

def build_trace(source):

    steps = []
    output = io.StringIO()
    namespace = {"__name__": "__main__"}

    def describe(value):
        kind = type(value)

        if kind in (int, float, bool, str, type(None)):
            return repr(value)[:300]

        if kind in (list, tuple, dict, set):
            try:
                return repr(value)[:300]
            except Exception:
                return "<collection>"

        return "<" + kind.__name__ + ">"

    def inspect_frame(frame):

        variables = []

        for name, value in list(frame.f_locals.items())[:50]:

            if name.startswith("__"):
                continue

            variables.append({
                "name": name,
                "value": describe(value),
                "type": type(value).__name__,
                "reference": str(id(value))
                    if type(value) in (list, dict, set)
                    else None
            })

        return variables

    def tracer(frame, event, arg):

        if frame.f_code.co_filename != "<bugquest>":
            return None

        if event in ("line", "call", "return", "exception"):

            if len(steps) >= 500:
                raise RuntimeError("Execution step limit reached")

            stack = []
            current = frame

            while current is not None:

                if current.f_code.co_filename == "<bugquest>":

                    stack.append({
                        "function": current.f_code.co_name,
                        "line": current.f_lineno,
                        "variables": inspect_frame(current)
                    })

                current = current.f_back

            steps.append({
                "line": frame.f_lineno,
                "event": event,
                "function": frame.f_code.co_name,
                "variables": inspect_frame(frame),
                "stack": stack[::-1],
                "output": output.getvalue()[-4000:]
            })

        return tracer

    error = None

    try:

        compiled = compile(
            source,
            "<bugquest>",
            "exec"
        )

        with contextlib.redirect_stdout(output):

            sys.settrace(tracer)

            try:
                exec(compiled, namespace)
            finally:
                sys.settrace(None)

    except BaseException as exc:

        error = type(exc).__name__ + ": " + str(exc)

    finally:

        sys.settrace(None)

    return json.dumps({
        "steps": steps,
        "output": output.getvalue()[-4000:],
        "error": error
    })

build_trace(student_code)
        `);

        self.postMessage({
            type: "result",
            data: JSON.parse(result)
        });

    } catch (error) {

        self.postMessage({
            type: "error",
            message: String(error)
        });

    }
};