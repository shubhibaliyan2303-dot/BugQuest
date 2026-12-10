const arenaQuestions = [

    {
        id: 1,
        title: "The Shared Memory Trap",
        topic: "Collections",
        difficulty: "Advanced",
        xp: 30,
        code: `a = [1, 2, 3]
b = [a] * 2
b[0].append(4)
b[1][0] = 9
print(a, b[0] is b[1])`,
        answer: "[9, 2, 3, 4] True",
        hint: "List multiplication repeats references.",
        explanation: "Both elements of b reference a."
    },

    {
        id: 2,
        title: "The Forgotten Argument",
        topic: "Functions",
        difficulty: "Advanced",
        xp: 30,
        code: `def f(x, a=[]):
    a.append(x)
    return a

print(f(1))
print(f(2))
print(f(3))`,
        answer: "[1]\n[1, 2]\n[1, 2, 3]",
        hint: "When is a default argument created?",
        explanation: "The default list is reused between calls."
    },

    {
        id: 3,
        title: "Recursive Mystery",
        topic: "Recursion",
        difficulty: "Intermediate",
        xp: 20,
        code: `def f(n):
    if n <= 1:
        return n
    return f(n-1) + f(n-2)

print(f(6))`,
        answer: "8",
        hint: "This is a Fibonacci recurrence.",
        explanation: "The sequence is 0, 1, 1, 2, 3, 5, 8."
    },

    {
        id: 4,
        title: "The Invisible Iteration",
        topic: "Loops",
        difficulty: "Advanced",
        xp: 30,
        code: `a = [1, 2, 3, 4, 5, 6]

for x in a:
    if x < 5:
        a.remove(x)

print(a)`,
        answer: "[2, 4, 5, 6]",
        hint: "Removing an element shifts later indices.",
        explanation: "The iterator skips some shifted elements."
    },

    {
        id: 5,
        title: "The Lambda Paradox",
        topic: "Functions",
        difficulty: "Advanced",
        xp: 30,
        code: `f = []

for i in range(4):
    f.append(lambda: i)

print([x() for x in f])`,
        answer: "[3, 3, 3, 3]",
        hint: "When is the value of i looked up?",
        explanation: "The lambdas look up i when called."
    },

    {
        id: 6,
        title: "Sorting Secrets",
        topic: "Algorithms",
        difficulty: "Intermediate",
        xp: 20,
        code: `a = [5, 1, 4, 2]

for j in range(len(a)-1):
    if a[j] > a[j+1]:
        a[j], a[j+1] = a[j+1], a[j]

print(a)`,
        answer: "[1, 4, 2, 5]",
        hint: "Only one bubble sort pass occurs.",
        explanation: "The largest value moves to the end."
    },

    {
        id: 7,
        title: "The Class Variable Mystery",
        topic: "OOP",
        difficulty: "Advanced",
        xp: 30,
        code: `class A:
    data = []

x = A()
y = A()

x.data.append(10)
y.data.append(20)

print(x.data)`,
        answer: "[10, 20]",
        hint: "Is data an instance or class attribute?",
        explanation: "The class-level list is shared."
    },

    {
        id: 8,
        title: "Nested Copy Nightmare",
        topic: "Collections",
        difficulty: "Advanced",
        xp: 30,
        code: `a = [[1, 2], [3, 4]]
b = a.copy()
b[0].append(5)
b.append([6])

print(a)`,
        answer: "[[1, 2, 5], [3, 4]]",
        hint: "A shallow copy shares nested objects.",
        explanation: "The outer lists differ, but inner lists are shared."
    },

    {
        id: 9,
        title: "Recursive Return Trap",
        topic: "Recursion",
        difficulty: "Advanced",
        xp: 30,
        code: `def f(n):
    if n == 0:
        return 1
    return n + f(n-1)

print(f(4))`,
        answer: "11",
        hint: "The base case returns 1, not 0.",
        explanation: "4 + 3 + 2 + 1 + 1 equals 11."
    },

    {
        id: 10,
        title: "The Ultimate Reference Trap",
        topic: "Collections",
        difficulty: "Boss Battle",
        xp: 100,
        code: `def f(x, a=[]):
    a.append(x)
    return a

p = f(1)
q = f(2)
r = p.copy()

f(3)
q.append(4)
r.append(5)

print(p)
print(q)
print(r)
print(p is q)`,
        answer: "[1, 2, 3, 4]\n[1, 2, 3, 4]\n[1, 2, 5]\nTrue",
        hint: "Track the default list and the independent copy.",
        explanation: "p and q share the default list. r is a separate copy."
    }
];


let currentChallenge = 0;


function openArena() {

    content.innerHTML = `
        <div class="hero">
            <small>TEST YOUR PROGRAMMING INSTINCTS</small>
            <h1>⚔️ Battle Arena</h1>
            <p>Think carefully. Every line matters.</p>
        </div>

        <select id="challenge-select"
                onchange="selectChallenge(this.value)">

            ${arenaQuestions.map((q, i) => `
                <option value="${i}">
                    ${progress.solved.includes(q.id)
                        ? "✓ " : ""}
                    ${q.title}
                </option>
            `).join("")}

        </select>

        <div id="challenge-area"></div>
    `;

    document.getElementById("challenge-select").value =
        currentChallenge;

    renderChallenge();
}


function selectChallenge(index) {

    currentChallenge = Number(index);

    renderChallenge();
}


function renderChallenge() {

    const q = arenaQuestions[currentChallenge];

    document.getElementById("challenge-area").innerHTML = `
        <div class="studio-layout">

            <div class="card">

                <small>${q.difficulty} · ${q.xp} XP</small>

                <h2>${q.title}</h2>

                <p>Topic: ${q.topic}</p>

                <pre id="challenge-code"></pre>

            </div>

            <div class="card">

                <h2>🎯 Predict the Output</h2>

                <textarea id="challenge-answer"
                          placeholder="Enter the exact output..."
                          style="min-height:150px">
                </textarea>

                <button onclick="submitChallenge()">
                    ⚔️ Submit Answer
                </button>

                <button onclick="showChallengeHint()">
                    💡 Hint
                </button>

                <p id="challenge-feedback"></p>

                <button onclick="nextChallenge()">
                    Next Challenge →
                </button>

            </div>

        </div>
    `;

    document.getElementById("challenge-code")
        .textContent = q.code;

    document.getElementById("challenge-answer").value = "";

    if (progress.solved.includes(q.id)) {

        document.getElementById("challenge-feedback")
            .textContent = "✓ Already completed. Practice again!";
    }
}


function showChallengeHint() {

    showPopup(
        "💡 Clue Unlocked",
        arenaQuestions[currentChallenge].hint
    );
}


function normalizeAnswer(text) {

    return text
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map(line => line.trimEnd())
        .join("\n")
        .trim();
}


function submitChallenge() {

    const q = arenaQuestions[currentChallenge];

    const answer = document.getElementById(
        "challenge-answer"
    ).value;

    const feedback = document.getElementById(
        "challenge-feedback"
    );

    if (!answer.trim()) {

        showPopup(
            "Empty Answer",
            "Predict the output before submitting."
        );

        return;
    }

    const correct =
        normalizeAnswer(answer) ===
        normalizeAnswer(q.answer);

    recordAnswer(q, correct);

    if (correct) {

        feedback.style.color = "#86efac";

        feedback.textContent =
            "✓ Correct! " + q.explanation;

        document.getElementById("challenge-select")
            .options[currentChallenge].textContent =
            "✓ " + q.title;

    } else {

        feedback.style.color = "#fda4af";

        feedback.textContent =
            "Not quite. Investigate the code and try again.";

        showPopup(
            "🔍 Another Attempt",
            q.hint
        );
    }
}


function nextChallenge() {

    currentChallenge =
        (currentChallenge + 1) % arenaQuestions.length;

    document.getElementById("challenge-select").value =
        currentChallenge;

    renderChallenge();
}