importScripts(
    "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"
);

const pythonReady = loadPyodide();

self.onmessage = async function (event) {

    try {

        const python = await pythonReady;

        self.postMessage({
            type: "status",
            message: "Running test cases..."
        });

        python.globals.set(
            "submission",
            event.data.code
        );

        python.globals.set(
            "challenge_data",
            JSON.stringify(event.data.challenge)
        );

        const result = await python.runPythonAsync(`

import json
import io
import contextlib

def evaluate_solution(source, challenge):

    results = []
    namespace = {}
    output = io.StringIO()

    try:

        with contextlib.redirect_stdout(output):

            exec(
                compile(source, "<solution>", "exec"),
                namespace
            )

        function = namespace.get(challenge["function"])

        if not callable(function):

            return {
                "error": "Required function not found.",
                "results": []
            }

    except BaseException as e:

        return {
            "error": type(e).__name__ + ": " + str(e),
            "results": []
        }

    for index, test in enumerate(challenge["tests"]):

        try:

            with contextlib.redirect_stdout(output):

                actual = function(*test["args"])

            expected = test["expected"]

            passed = (
                type(actual) is type(expected)
                and actual == expected
            )

            results.append({
                "number": index + 1,
                "input": repr(test["args"]),
                "expected": repr(expected),
                "actual": repr(actual)[:500],
                "passed": bool(passed)
            })

        except BaseException as e:

            results.append({
                "number": index + 1,
                "input": repr(test["args"]),
                "expected": repr(test["expected"]),
                "actual": type(e).__name__ + ": " + str(e),
                "passed": False
            })

    return {
        "error": None,
        "results": results
    }

json.dumps(
    evaluate_solution(
        submission,
        json.loads(challenge_data)
    )
)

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