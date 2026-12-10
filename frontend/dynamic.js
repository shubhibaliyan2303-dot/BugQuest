let executionWorker = null;
let executionTimeout = null;
let executionSteps = [];
let executionIndex = 0;
let executionTimer = null;
let executionSource = "";
let executionResult = null;


function stopExecutionPlayback() {

    clearInterval(executionTimer);
    executionTimer = null;

}


function closeExecutionWorker() {

    clearTimeout(executionTimeout);

    if (executionWorker) {

        executionWorker.terminate();
        executionWorker = null;

    }
}


function visualizeUserCode() {

    if (!editor) return;

    executionSource = editor.getValue();

    if (!executionSource.trim()) {

        showPopup(
            "Empty Workspace",
            "Write some Python code first."
        );

        return;
    }

    if (executionSource.length > 10000) {

        showPopup(
            "Code Too Long",
            "Try a shorter Python program."
        );

        return;
    }

    openPage("Visual Debugger");

    openExecutionLab();

    runExecution();

}


function openExecutionLab() {

    stopExecutionPlayback();
    closeExecutionWorker();

    content.innerHTML = `
        <div class="hero">
            <small>DYNAMIC PYTHON VISUALISATION</small>
            <h1>🧬 Execution Lab</h1>
            <p>Explore what happens inside your own code.</p>

            <button onclick="openPage('Code Studio')">
                ← Code Studio
            </button>

            <button onclick="openVisualizer()">
                Guided Lessons
            </button>
        </div>

        <p id="execution-status">
            Initialising Python engine...
        </p>

        <div class="studio-layout">

            <div class="card">
                <h2>Source Code</h2>
                <div id="execution-code"></div>
            </div>

            <div class="card">
                <h2>Live Variable Inspector</h2>
                <div id="execution-variables"></div>
            </div>

        </div>

        <div class="grid" style="margin-top:18px">

            <div class="card">
                <h2>🔗 Memory References</h2>
                <div id="execution-memory"></div>
            </div>

            <div class="card">
                <h2>📚 Call Stack</h2>
                <div id="execution-stack"></div>
            </div>

            <div class="card">
                <h2>💻 Output Console</h2>
                <pre id="execution-output"></pre>
            </div>

        </div>

        <div class="card" style="margin-top:18px">

            <h2>Execution Timeline</h2>

            <p id="execution-counter"></p>

            <input type="range"
                   id="execution-slider"
                   min="0"
                   max="0"
                   value="0"
                   oninput="seekExecution(this.value)">

            <div class="visual-controls">

                <button onclick="seekExecution(0)">
                    ↻ Restart
                </button>

                <button onclick="moveExecution(-1)">
                    ◀ Previous
                </button>

                <button onclick="playExecution()">
                    ▶ Play
                </button>

                <button onclick="stopExecutionPlayback()">
                    ⏸ Pause
                </button>

                <button onclick="moveExecution(1)">
                    Next ▶
                </button>

                <button onclick="cancelExecution()">
                    Stop Execution
                </button>

            </div>

            <select id="execution-speed">
                <option value="1500">Slow</option>
                <option value="800" selected>Normal</option>
                <option value="300">Fast</option>
            </select>

        </div>
    `;

    renderExecutionCode(-1);

}


function runExecution() {

    closeExecutionWorker();

    executionSteps = [];
    executionIndex = 0;
    executionResult = null;

    executionWorker = new Worker("python-worker.js");

    executionWorker.onmessage = function (event) {

        const message = event.data;

        const status = document.getElementById(
            "execution-status"
        );

        if (!status) {

            closeExecutionWorker();
            return;

        }

        if (message.type === "status") {

            status.textContent = message.message;

        }

        if (message.type === "result") {

            executionResult = message.data;

            executionSteps = message.data.steps;

            executionIndex = 0;

            closeExecutionWorker();

            status.textContent = message.data.error
                ? "Execution stopped: " + message.data.error
                : "✓ Execution trace generated successfully.";

            if (executionSteps.length) {

                renderExecutionStep();

            } else {

                document.getElementById(
                    "execution-output"
                ).textContent =
                    message.data.error || message.data.output;

            }
        }

        if (message.type === "error") {

            status.textContent = message.message;

            closeExecutionWorker();

        }
    };

    executionWorker.onerror = function () {

        cancelExecution("Python engine failed to load.");

    };

    executionTimeout = setTimeout(() => {

        cancelExecution(
            "Execution timed out. Try a shorter program."
        );

    }, 45000);

    executionWorker.postMessage({
        code: executionSource
    });

}


function cancelExecution(message = "Execution stopped.") {

    closeExecutionWorker();
    stopExecutionPlayback();

    const status = document.getElementById(
        "execution-status"
    );

    if (status) status.textContent = message;

}


function renderExecutionCode(activeLine) {

    const area = document.getElementById(
        "execution-code"
    );

    if (!area) return;

    area.replaceChildren();

    executionSource.split("\n").forEach((line, i) => {

        const element = document.createElement("div");

        element.className = "execution-line";

        if (i + 1 === activeLine) {

            element.classList.add("active-line");

        }

        element.textContent =
            `${String(i + 1).padStart(3)}  ${line}`;

        area.appendChild(element);

    });
}


function addExecutionBlock(parent, text) {

    const block = document.createElement("div");

    block.className = "execution-block";

    block.textContent = text;

    parent.appendChild(block);

}


function renderExecutionStep() {

    if (!executionSteps.length) return;

    const step = executionSteps[executionIndex];

    renderExecutionCode(step.line);

    const variables = document.getElementById(
        "execution-variables"
    );

    const memory = document.getElementById(
        "execution-memory"
    );

    const stack = document.getElementById(
        "execution-stack"
    );

    variables.replaceChildren();
    memory.replaceChildren();
    stack.replaceChildren();

    const references = new Map();

    step.variables.forEach(variable => {

        addExecutionBlock(
            variables,
            `${variable.name} = ${variable.value}
Type: ${variable.type}`
        );

        if (variable.reference) {

            if (!references.has(variable.reference)) {

                references.set(variable.reference, {
                    names: [],
                    value: variable.value
                });

            }

            references.get(variable.reference)
                .names.push(variable.name);

        }
    });

    references.forEach(object => {

        addExecutionBlock(
            memory,
            `${object.names.join(", ")} → ${object.value}`
        );

    });

    step.stack.forEach(frame => {

        addExecutionBlock(
            stack,
            `${frame.function} · Line ${frame.line}`
        );

    });

    if (!variables.children.length) {

        addExecutionBlock(
            variables,
            "No variables created yet."
        );

    }

    if (!memory.children.length) {

        addExecutionBlock(
            memory,
            "No tracked mutable objects."
        );

    }

    document.getElementById(
        "execution-output"
    ).textContent =
        step.output || "Waiting for output...";

    document.getElementById(
        "execution-counter"
    ).textContent =
        `Step ${executionIndex + 1} of ${executionSteps.length}
        | Line ${step.line} | ${step.event}`;

    const slider = document.getElementById(
        "execution-slider"
    );

    slider.max = executionSteps.length - 1;
    slider.value = executionIndex;

}


function moveExecution(direction) {

    if (!executionSteps.length) return;

    executionIndex = Math.max(
        0,
        Math.min(
            executionIndex + direction,
            executionSteps.length - 1
        )
    );

    renderExecutionStep();

}


function seekExecution(value) {

    stopExecutionPlayback();

    if (!executionSteps.length) return;

    executionIndex = Number(value);

    renderExecutionStep();

}


function playExecution() {

    stopExecutionPlayback();

    if (!executionSteps.length) return;

    const speed = Number(
        document.getElementById("execution-speed").value
    );

    executionTimer = setInterval(() => {

        if (!document.getElementById("execution-code")) {

            stopExecutionPlayback();
            return;

        }

        if (executionIndex >= executionSteps.length - 1) {

            stopExecutionPlayback();

            showPopup(
                "✨ Execution Complete",
                executionResult.error ||
                "You have explored the execution of your code."
            );

            return;
        }

        moveExecution(1);

    }, speed);

}
