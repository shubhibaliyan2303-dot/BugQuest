const visualLessons = [

    {
        title: "Memory and List Aliasing",

        code: [
            "a = [1, 2]",
            "b = a",
            "b.append(3)",
            "c = a.copy()",
            "c.append(4)"
        ],

        steps: [
            {
                text: "Python creates a list in memory.",
                values: ["a → [1, 2]"]
            },
            {
                text: "Both variables reference the same list.",
                values: ["a, b → [1, 2]"]
            },
            {
                text: "Changing b also affects a.",
                values: ["a, b → [1, 2, 3]"]
            },
            {
                text: "copy() creates a separate list.",
                values: [
                    "a, b → [1, 2, 3]",
                    "c → [1, 2, 3]"
                ]
            },
            {
                text: "Changing c does not affect a or b.",
                values: [
                    "a, b → [1, 2, 3]",
                    "c → [1, 2, 3, 4]"
                ]
            }
        ]
    },

    {
        title: "Recursion and Call Stack",

        code: [
            "def factorial(n):",
            "    if n == 0:",
            "        return 1",
            "    return n * factorial(n-1)",
            "factorial(3)"
        ],

        steps: [
            {
                text: "The first function call begins.",
                values: ["factorial(3)"]
            },
            {
                text: "A new recursive call is created.",
                values: ["factorial(3)", "factorial(2)"]
            },
            {
                text: "The call stack grows.",
                values: [
                    "factorial(3)",
                    "factorial(2)",
                    "factorial(1)"
                ]
            },
            {
                text: "The base case returns 1.",
                values: [
                    "factorial(3)",
                    "factorial(2)",
                    "factorial(1)",
                    "factorial(0) → 1"
                ]
            },
            {
                text: "factorial(1) returns 1 × 1.",
                values: [
                    "factorial(3)",
                    "factorial(2)",
                    "factorial(1) → 1"
                ]
            },
            {
                text: "factorial(2) returns 2 × 1.",
                values: [
                    "factorial(3)",
                    "factorial(2) → 2"
                ]
            },
            {
                text: "The final result is 3 × 2 = 6.",
                values: ["factorial(3) → 6"]
            }
        ]
    },

    {
        title: "Loop and Variable Tracking",

        code: [
            "total = 0",
            "for i in range(1, 5):",
            "    total += i",
            "print(total)"
        ],

        steps: [
            {
                text: "Initialise the accumulator.",
                values: ["total = 0"]
            },
            ...[1, 2, 3, 4].map(i => ({
                text: `Add ${i} to total.`,
                values: [
                    `i = ${i}`,
                    `total = ${i * (i + 1) / 2}`
                ]
            })),
            {
                text: "The loop ends and prints 10.",
                values: ["Output = 10"]
            }
        ]
    },

    {
        title: "Bubble Sort",

        code: [
            "a = [5, 2, 4, 1]",
            "for i in range(len(a)):",
            "    for j in range(len(a)-i-1):",
            "        if a[j] > a[j+1]:",
            "            a[j], a[j+1] = a[j+1], a[j]"
        ],

        steps: createBubbleSteps([5, 2, 4, 1])
    }
];


function createBubbleSteps(numbers) {

    const a = [...numbers];

    const steps = [{
        text: "Initial unsorted array.",
        values: [...a]
    }];

    for (let i = 0; i < a.length; i++) {

        for (let j = 0; j < a.length - i - 1; j++) {

            steps.push({
                text: `Compare ${a[j]} and ${a[j+1]}.`,
                values: [...a],
                active: [j, j+1]
            });

            if (a[j] > a[j+1]) {

                [a[j], a[j+1]] = [a[j+1], a[j]];

                steps.push({
                    text: "Swap the elements.",
                    values: [...a],
                    active: [j, j+1]
                });

            } else {

                steps.push({
                    text: "Already in the correct order.",
                    values: [...a],
                    active: [j, j+1]
                });

            }
        }
    }

    steps.push({
        text: "Sorting complete!",
        values: [...a]
    });

    return steps;
}


let visualStep = 0;
let visualLesson = 0;
let visualTimer = null;


function stopVisualizer() {

    clearInterval(visualTimer);
    visualTimer = null;

}


function openVisualizer() {

    stopVisualizer();

    visualStep = 0;

    content.innerHTML = `
        <div class="hero">
            <small>INTERACTIVE LEARNING LAB</small>
            <h1>🧬 Visual Debugger</h1>
            <p>See what happens behind your code.</p>
        </div>

        <select id="lesson-select"
                onchange="selectVisualLesson(this.value)">

            ${visualLessons.map((lesson, i) =>
                `<option value="${i}">
                    ${lesson.title}
                </option>`
            ).join("")}

        </select>

        <div class="studio-layout">

            <div class="card">
                <h2>Source Code</h2>
                <pre id="visual-code"></pre>
            </div>

            <div class="card">
                <h2>Live Visualisation</h2>

                <div id="visual-objects"></div>

                <p id="visual-description"></p>

                <p id="visual-counter"></p>

                <input type="range"
                       id="visual-slider"
                       min="0"
                       value="0"
                       oninput="seekVisualStep(this.value)">

                <div class="visual-controls">

                    <button onclick="moveVisualStep(-1)">
                        ◀ Previous
                    </button>

                    <button onclick="playVisualizer()">
                        ▶ Play
                    </button>

                    <button onclick="stopVisualizer()">
                        ⏸ Pause
                    </button>

                    <button onclick="moveVisualStep(1)">
                        Next ▶
                    </button>

                    <button onclick="restartVisualizer()">
                        ↻ Restart
                    </button>

                </div>

                <p>Animation speed</p>

                <select id="visual-speed"
                        onchange="changeVisualSpeed()">
                    <option value="1500">Slow</option>
                    <option value="900" selected>Normal</option>
                    <option value="400">Fast</option>
                </select>

            </div>

        </div>
    `;

    document.getElementById("lesson-select").value =
        visualLesson;

    renderVisualStep();

}


function selectVisualLesson(index) {

    stopVisualizer();

    visualLesson = Number(index);
    visualStep = 0;

    renderVisualStep();

}


function renderVisualStep() {

    const lesson = visualLessons[visualLesson];
    const step = lesson.steps[visualStep];

    document.getElementById("visual-code").textContent =
        lesson.code.join("\n");

    document.getElementById("visual-description").textContent =
        step.text;

    document.getElementById("visual-counter").textContent =
        `Step ${visualStep + 1} of ${lesson.steps.length}`;

    const slider = document.getElementById("visual-slider");

    slider.max = lesson.steps.length - 1;
    slider.value = visualStep;

    const objects = document.getElementById("visual-objects");

    objects.replaceChildren();

    step.values.forEach((value, index) => {

        const block = document.createElement("div");

        block.className = "memory-block";

        if (typeof value === "number") {

            block.classList.add("sort-bar");

            block.style.height = `${value * 30 + 30}px`;

        }

        if (step.active?.includes(index)) {

            block.classList.add("highlight-block");

        }

        block.textContent = value;

        objects.appendChild(block);

    });

}


function moveVisualStep(direction) {

    const lesson = visualLessons[visualLesson];

    visualStep = Math.max(
        0,
        Math.min(
            visualStep + direction,
            lesson.steps.length - 1
        )
    );

    renderVisualStep();

}


function seekVisualStep(value) {

    stopVisualizer();

    visualStep = Number(value);

    renderVisualStep();

}


function playVisualizer() {

    stopVisualizer();

    const speed = Number(
        document.getElementById("visual-speed").value
    );

    visualTimer = setInterval(() => {

        if (!document.getElementById("visual-objects")) {

            stopVisualizer();
            return;

        }

        const lesson = visualLessons[visualLesson];

        if (visualStep >= lesson.steps.length - 1) {

            stopVisualizer();

            showPopup(
                "✨ Visualisation Complete",
                "You have explored every step of this concept!"
            );

            return;
        }

        moveVisualStep(1);

    }, speed);

}


function changeVisualSpeed() {

    if (visualTimer !== null) {

        playVisualizer();

    }

}


function restartVisualizer() {

    stopVisualizer();

    visualStep = 0;

    renderVisualStep();

}