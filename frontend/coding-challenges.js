const realCodingChallenges = [

    {
        id: 201,
        title: "Palindrome Detector",
        topic: "Algorithms",
        difficulty: "Intermediate",
        mode: "Code from Scratch",
        xp: 60,
        function: "palindrome",
        prompt: "Return True if the string is a palindrome.",
        code: `def palindrome(s):
    # Write your solution
    pass`,
        hint: "Compare the string with its reverse.",
        explanation: "A palindrome reads the same in both directions.",
        tests: [
            {args: ["madam"], expected: true},
            {args: ["hello"], expected: false},
            {args: ["racecar"], expected: true},
            {args: [""], expected: true},
            {args: ["a"], expected: true}
        ]
    },

    {
        id: 202,
        title: "Factorial Master",
        topic: "Recursion",
        difficulty: "Intermediate",
        mode: "Code from Scratch",
        xp: 60,
        function: "factorial",
        prompt: "Return the factorial of a non-negative integer.",
        code: `def factorial(n):
    # Write your solution
    pass`,
        hint: "Remember that 0! = 1.",
        explanation: "Factorial multiplies all positive integers up to n.",
        tests: [
            {args: [0], expected: 1},
            {args: [1], expected: 1},
            {args: [5], expected: 120},
            {args: [7], expected: 5040},
            {args: [10], expected: 3628800}
        ]
    },

    {
        id: 203,
        title: "Second Largest",
        topic: "Collections",
        difficulty: "Advanced",
        mode: "Code from Scratch",
        xp: 60,
        function: "second_largest",
        prompt: "Return the second largest distinct number. Return None if it does not exist.",
        code: `def second_largest(a):
    # Write your solution
    pass`,
        hint: "Think about duplicate values.",
        explanation: "The second largest must differ from the largest.",
        tests: [
            {args: [[5, 2, 9, 7]], expected: 7},
            {args: [[5, 5, 3]], expected: 3},
            {args: [[-5, -2, -8]], expected: -5},
            {args: [[4]], expected: null},
            {args: [[8, 8, 8]], expected: null}
        ]
    },

    {
        id: 204,
        title: "Repair Fibonacci",
        topic: "Recursion",
        difficulty: "Advanced",
        mode: "Fix the Code",
        xp: 50,
        function: "fib",
        prompt: "Fix the function to return the nth Fibonacci number, starting with F(0)=0.",
        code: `def fib(n):
    if n <= 1:
        return 1
    return fib(n-1) + fib(n-2)`,
        hint: "Check the base cases.",
        explanation: "Fibonacci starts with 0 and 1.",
        tests: [
            {args: [0], expected: 0},
            {args: [1], expected: 1},
            {args: [2], expected: 1},
            {args: [6], expected: 8},
            {args: [10], expected: 55}
        ]
    },

    {
        id: 205,
        title: "Prime Number Detector",
        topic: "Loops",
        difficulty: "Advanced",
        mode: "Code from Scratch",
        xp: 60,
        function: "is_prime",
        prompt: "Return True if n is prime, otherwise False.",
        code: `def is_prime(n):
    # Write your solution
    pass`,
        hint: "Numbers below 2 are not prime.",
        explanation: "Prime numbers have exactly two positive divisors.",
        tests: [
            {args: [1], expected: false},
            {args: [2], expected: true},
            {args: [17], expected: true},
            {args: [25], expected: false},
            {args: [97], expected: true},
            {args: [-3], expected: false}
        ]
    },

    {
        id: 206,
        title: "Frequency Counter",
        topic: "Collections",
        difficulty: "Advanced",
        mode: "Code from Scratch",
        xp: 60,
        function: "frequency",
        prompt: "Return a dictionary containing the frequency of each element.",
        code: `def frequency(a):
    # Write your solution
    pass`,
        hint: "Explore dictionary.get().",
        explanation: "A dictionary maps each element to its count.",
        tests: [
            {
                args: [[1, 1, 2]],
                expected: {"1": 2, "2": 1}
            },
            {
                args: [["a", "b", "a"]],
                expected: {"a": 2, "b": 1}
            },
            {
                args: [[]],
                expected: {}
            },
            {
                args: [["x", "x", "x"]],
                expected: {"x": 3}
            }
        ]
    },

    {
        id: 207,
        title: "Remove Duplicates",
        topic: "Collections",
        difficulty: "Advanced",
        mode: "Code from Scratch",
        xp: 60,
        function: "unique",
        prompt: "Remove duplicates while preserving the original order.",
        code: `def unique(a):
    # Write your solution
    pass`,
        hint: "Track which elements have already appeared.",
        explanation: "Preserving order requires keeping first occurrences.",
        tests: [
            {args: [[1, 2, 1, 3]], expected: [1, 2, 3]},
            {args: [[4, 4, 4]], expected: [4]},
            {args: [[]], expected: []},
            {args: [[3, 1, 3, 2]], expected: [3, 1, 2]},
            {args: [[-1, 0, -1]], expected: [-1, 0]}
        ]
    },

    {
        id: 208,
        title: "Boss: Maximum Subarray",
        topic: "Algorithms",
        difficulty: "Boss Battle",
        mode: "Boss Battles",
        xp: 100,
        function: "max_subarray",
        prompt: "Return the largest sum of any non-empty contiguous subarray. The input is non-empty.",
        code: `def max_subarray(a):
    # Write your solution
    pass`,
        hint: "At each position, decide whether to extend the previous subarray or start a new one.",
        explanation: "Kadane's algorithm solves this problem in linear time.",
        tests: [
            {
                args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]],
                expected: 6
            },
            {args: [[1, 2, 3]], expected: 6},
            {args: [[-5, -2, -8]], expected: -2},
            {args: [[7]], expected: 7},
            {args: [[4, -1, 2, 1]], expected: 6}
        ]
    }

];

// Use string elements for the frequency challenge
// so expected dictionary keys retain their Python type.

realCodingChallenges.find(
    q => q.id === 206
).tests[0].args = [["1", "1", "2"]];

arenaQuestions.push(...realCodingChallenges);

let judgeWorker = null;
let judgeTimeout = null;

function stopJudge() {

    clearTimeout(judgeTimeout);

    if (judgeWorker) {

        judgeWorker.terminate();
        judgeWorker = null;

    }

}

const previousArenaRenderer = renderChallenge;

renderChallenge = function () {

    stopJudge();

    const q = arenaQuestions[currentChallenge];

    if (!q.tests) {

        previousArenaRenderer();
        return;

    }

    const area = document.getElementById(
        "challenge-area"
    );

    area.innerHTML = `

        <div class="hero">

            <small>LIVE CODING CHALLENGE</small>

            <h2>💻 ${q.title}</h2>

            <p>${q.prompt}</p>

            <p>
                ${q.difficulty} •
                ${q.topic} •
                ⚡ ${q.xp} XP
            </p>

        </div>

        <div class="studio-layout">

            <div class="card">

                <h2>🐍 Your Solution</h2>

                <textarea
                    id="live-solution"
                    spellcheck="false"
                    style="min-height:350px"
                ></textarea>

                <div class="visual-controls">

                    <button
                        id="run-judge"
                        onclick="runJudge()">

                        ▶ Run Test Cases

                    </button>

                    <button onclick="cancelJudge()">
                        ■ Stop
                    </button>

                    <button onclick="showPopup(
                        '💡 Hint',
                        arenaQuestions[currentChallenge].hint
                    )">

                        💡 Hint

                    </button>

                    <button onclick="resetSolution()">
                        Reset
                    </button>

                    <button onclick="nextChallenge()">
                        Next →
                    </button>

                </div>

            </div>

            <div class="card">

                <h2>🧪 Test Results</h2>

                <p id="judge-status">
                    Ready to evaluate your solution.
                </p>

                <progress
                    id="judge-progress"
                    value="0"
                    max="${q.tests.length}">
                </progress>

                <div id="judge-results"></div>

            </div>

        </div>

    `;

    document.getElementById(
        "live-solution"
    ).value = q.code;

};


function resetSolution() {

    cancelJudge();

    document.getElementById(
        "live-solution"
    ).value = arenaQuestions[currentChallenge].code;

    document.getElementById(
        "judge-results"
    ).replaceChildren();

    document.getElementById(
        "judge-progress"
    ).value = 0;

    document.getElementById(
        "judge-status"
    ).textContent = "Solution reset.";

}


function cancelJudge() {

    stopJudge();

    const button = document.getElementById(
        "run-judge"
    );

    const status = document.getElementById(
        "judge-status"
    );

    if (button) button.disabled = false;

    if (status) {

        status.textContent = "Execution stopped.";

    }

}


function runJudge() {

    stopJudge();

    const q = arenaQuestions[currentChallenge];

    const input = document.getElementById(
        "live-solution"
    );

    const code = input.value;

    const button = document.getElementById(
        "run-judge"
    );

    const status = document.getElementById(
        "judge-status"
    );

    const results = document.getElementById(
        "judge-results"
    );

    if (!code.trim()) {

        showPopup(
            "Empty Solution",
            "Write your Python solution first."
        );

        return;

    }

    if (code.length > 10000) {

        showPopup(
            "Solution Too Long",
            "Use fewer than 10000 characters."
        );

        return;

    }

    button.disabled = true;

    results.replaceChildren();

    document.getElementById(
        "judge-progress"
    ).value = 0;

    status.textContent =
        "Loading Python environment...";

    const version = pageVersion;

    try {

        judgeWorker = new Worker(
            "judge-worker.js"
        );

    } catch (error) {

        status.textContent = String(error);
        button.disabled = false;
        return;

    }

    const worker = judgeWorker;

    function stillActive() {

        return (
            judgeWorker === worker &&
            pageVersion === version &&
            input.isConnected
        );

    }

    judgeWorker.onmessage = function (event) {

        if (!stillActive()) return;

        const message = event.data;

        if (message.type === "status") {

            status.textContent = message.message;

        }

        if (message.type === "error") {

            status.textContent = message.message;

            button.disabled = false;

            stopJudge();

        }

        if (message.type === "result") {

            stopJudge();

            button.disabled = false;

            if (input.value !== code) {

                status.textContent =
                    "Solution changed. Run again.";

                return;

            }

            displayJudgeResults(
                q,
                message.data
            );

        }

    };

    judgeWorker.onerror = function () {

        if (!stillActive()) return;

        status.textContent =
            "Python failed to load. Check your internet connection.";

        button.disabled = false;

        stopJudge();

    };

    judgeTimeout = setTimeout(function () {

        if (!stillActive()) return;

        stopJudge();

        status.textContent =
            "Time limit reached. Check for slow or infinite loops.";

        button.disabled = false;

    }, 45000);

    judgeWorker.postMessage({

        code: code,

        challenge: {

            function: q.function,

            tests: q.tests

        }

    });

}


function displayJudgeResults(q, data) {

    const container = document.getElementById(
        "judge-results"
    );

    const status = document.getElementById(
        "judge-status"
    );

    container.replaceChildren();

    if (data.error) {

        status.textContent = "Execution Error";

        const error = document.createElement("p");

        error.style.color = "#fda4af";

        error.textContent = data.error;

        container.appendChild(error);

        recordAnswer(q, false);

        return;

    }

    let passed = 0;

    data.results.forEach(test => {

        if (test.passed) passed++;

        const card = document.createElement("div");

        card.className = "bug-card";

        card.style.borderLeftColor = test.passed
            ? "#86efac"
            : "#fb7185";

        const heading = document.createElement("h3");

        heading.style.color = test.passed
            ? "#86efac"
            : "#fda4af";

        heading.textContent = test.passed
            ? `✓ Test ${test.number} Passed`
            : `✗ Test ${test.number} Failed`;

        const details = document.createElement("p");

        details.style.whiteSpace = "pre-wrap";

        details.style.overflowWrap = "anywhere";

        details.textContent =
            `Input: ${test.input}\n` +
            `Expected: ${test.expected}\n` +
            `Your result: ${test.actual}`;

        card.append(heading, details);

        container.appendChild(card);

    });

    document.getElementById(
        "judge-progress"
    ).value = passed;

    const correct =
        passed === q.tests.length &&
        data.results.length === q.tests.length;

    status.textContent =
        `${passed}/${q.tests.length} test cases passed`;

    status.style.color = correct
        ? "#86efac"
        : "#fda4af";

    recordAnswer(q, correct);

    if (correct) {

        const option = document.querySelector(
            "#challenge-select option:checked"
        );

        if (option) {

            option.textContent = "✓ " + q.title;

        }

        const message = document.createElement("p");

        message.textContent =
            "🎉 Challenge completed! " + q.explanation;

        container.appendChild(message);

    } else {

        showPopup(
            "🧪 Test Report",
            `${passed}/${q.tests.length} passed.\n\n` +
            "Review the failed test cases and try again."
        );

    }

}


// Stop execution when leaving the arena.

document.getElementById(
    "navigation"
).addEventListener(
    "click",
    stopJudge,
    true
);
const squareChallenge = arenaQuestions.find(
    q => q.id === 111
);

if (squareChallenge) {
    Object.assign(squareChallenge, {
        function: "square",
        prompt: "Return the square of x.",
        code: `def square(x):
    pass`,
        tests: [
            {args: [2], expected: 4},
            {args: [5], expected: 25},
            {args: [0], expected: 0},
            {args: [-3], expected: 9},
            {args: [10], expected: 100}
        ]
    });
}