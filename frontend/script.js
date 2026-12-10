const modules = [
    ["🏠", "Dashboard", "Your personal coding universe"],
    ["💻", "Code Studio", "Your intelligent coding workspace"],
    ["🔍", "Bug Detective", "Investigate programming mistakes"],
    ["🧬", "Visual Debugger", "Understand how code works"],
    ["⚔️", "Battle Arena", "Take on complex challenges"],
    ["🌌", "Skill Universe", "Explore your learning journey"],
    ["✨", "AI Mentor", "Understand difficult concepts"],
    ["🏆", "Campus League", "Participate in competitions"]
];

const content = document.getElementById("content");
const navigation = document.getElementById("navigation");

let editor = null;
let currentPage = "";
let pageVersion = 0;

const starterCode = `# Welcome to BugQuest!

a = [1, 2, 3]
b = a
b.append(4)

print(a)
`;

let savedCode = localStorage.getItem("bugquest_code")
    ?? starterCode;


// Configure Monaco Editor

const monacoReady = new Promise((resolve, reject) => {

    if (typeof require === "undefined") {
        reject(new Error("Editor library unavailable"));
        return;
    }

    require.config({
        paths: {
            vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs"
        }
    });

    require(["vs/editor/editor.main"], resolve, reject);

});

monacoReady.catch(() => {});


// Navigation

modules.forEach(([icon, name]) => {

    const button = document.createElement("button");

    button.textContent = `${icon} ${name}`;

    button.onclick = () => openPage(name);

    navigation.appendChild(button);

});


// Popups

function showPopup(title, message) {

    document.getElementById("popup-title").textContent = title;

    document.getElementById("popup-message").textContent = message;

    const popup = document.getElementById("popup");

    if (!popup.open) {
        popup.showModal();
    }

}


// Navigation system

function openPage(name) {
    stopExecutionPlayback();
    closeExecutionWorker();
    stopVisualizer();

    pageVersion++;

    if (editor) {

        savedCode = editor.getValue();

        const model = editor.getModel();

        editor.dispose();

        if (model) model.dispose();

        editor = null;
    }

    currentPage = name;

    document.querySelectorAll("nav button").forEach(button => {

        button.classList.toggle(
            "active",
            button.textContent.endsWith(name)
        );

    });

    if (name === "Dashboard") {

        content.innerHTML = `
            <div class="hero">

                <small>WELCOME TO BUGQUEST</small>

                <h1>Break it. Fix it. Master it.</h1>

                <p>Every mistake is a new discovery.</p>

                <button onclick="openPage('Code Studio')">
                    Enter the playground →
                </button>

            </div>

            <div class="grid">

                ${modules.slice(1).map(([icon, title, desc]) => `
                    <div class="card clickable"
                         onclick="openPage('${title}')">

                        <h1>${icon}</h1>
                        <h2>${title}</h2>
                        <p>${desc}</p>

                    </div>
                `).join("")}

            </div>
        `;

    }

    else if (
        name === "Code Studio" ||
        name === "Bug Detective"
    ) {

        createStudio();

    }
    
    else if(name==="Visual Debugger"){
        openVisualizer();
    }
    else if(name==="Battle Arena"){
        openArena();
    }
    else if(name==="Skill Universe"){
        openSkills();
    }

    else {

        content.innerHTML = `
            <div class="hero">
                <h1>${name}</h1>
                <p>This module is under development.</p>

                <button onclick="openPage('Dashboard')">
                    Back to Dashboard
                </button>
            </div>
        `;

    }

}


// Professional Code Studio

async function createStudio() {

    const version = pageVersion;

    content.innerHTML = `
        <h1>${currentPage}</h1>

        <p>Write. Investigate. Understand. Improve.</p>

        <div class="studio-layout">

            <div class="editor-window">

                <div class="editor-toolbar">

                    <strong>🐍 main.py</strong>

                    <div>

                        <button onclick="changeTheme()">
                            Theme
                        </button>

                        <button onclick="resetCode()">
                            Reset
                        </button>
                        <button onclick="visualizeUserCode()">
    🧬 Visualize Code
</button>


                        <button id="analyse-button"
                                onclick="investigate()"
                                disabled>
                            🔍 Investigate
                        </button>

                    </div>

                </div>

                <div id="editor"></div>

                <div class="editor-status" id="editor-status">
                    Loading editor...
                </div>

            </div>

            <div class="investigation-panel">

                <h2>🔎 Investigation Lab</h2>

                <div id="report">

                    <p>
                        Your detected issues will appear here.
                    </p>

                </div>

            </div>

        </div>
    `;

    try {

        await monacoReady;

        if (version !== pageVersion) return;

        editor = monaco.editor.create(
            document.getElementById("editor"),
            {
                value: savedCode,
                language: "python",
                theme: "vs-dark",
                fontSize: 15,
                automaticLayout: true,
                minimap: { enabled: true },
                lineNumbers: "on",
                wordWrap: "on",
                tabSize: 4,
                autoClosingBrackets: "always",
                autoClosingQuotes: "always",
                scrollBeyondLastLine: false,
                padding: { top: 15 }
            }
        );

        editor.onDidChangeModelContent(() => {

            savedCode = editor.getValue();

            localStorage.setItem(
                "bugquest_code",
                savedCode
            );

            monaco.editor.setModelMarkers(
                editor.getModel(),
                "bugquest",
                []
            );

            document.getElementById("report").textContent =
                "Code changed. Investigate again.";

            updateStatus();

        });

        document.getElementById(
            "analyse-button"
        ).disabled = false;

        updateStatus();

    }

    catch (error) {

        if (version !== pageVersion) return;

        document.getElementById("editor-status").textContent =
            "Editor failed to load. Check your internet connection.";

    }

}


// Editor status

function updateStatus() {

    if (!editor) return;

    const lines = editor.getModel().getLineCount();

    document.getElementById("editor-status").textContent =
        `Python • ${lines} lines • Autosave enabled`;

}


// Theme switching

let darkTheme = true;

function changeTheme() {

    if (!editor) return;

    darkTheme = !darkTheme;

    monaco.editor.setTheme(
        darkTheme ? "vs-dark" : "vs"
    );

}


// Reset code

function resetCode() {

    if (!editor) return;

    if (confirm("Reset your current code?")) {

        editor.setValue(starterCode);

    }

}


// Backend connection

async function investigate() {

    if (!editor) return;

    const code = editor.getValue();

    const version = pageVersion;

    const button = document.getElementById("analyse-button");

    const report = document.getElementById("report");

    if (!code.trim()) {

        showPopup(
            "Empty Workspace",
            "Enter your Python code first."
        );

        return;

    }

    if (code.length > 20000) {

        showPopup(
            "Code Too Long",
            "Please enter a shorter code sample."
        );

        return;

    }

    button.disabled = true;

    button.textContent = "Scanning...";

    report.textContent = "🔎 Investigating your code...";

    try {

        const response = await fetch("/api/analyse", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ code })

        });

        if (!response.ok) {

            throw new Error("Analysis failed");

        }

        const data = await response.json();

        if (version !== pageVersion || !editor) return;

        if (editor.getValue() !== code) {

            report.textContent =
                "Code changed. Please investigate again.";

            return;

        }

        displayReport(data);

    }

    catch (error) {

        if (version !== pageVersion) return;

        report.textContent = "Unable to connect to backend.";

        showPopup(
            "Connection Error",
            "Check whether your Python server is running."
        );

    }

    finally {

        if (version === pageVersion) {

            button.disabled = false;

            button.textContent = "🔍 Investigate";

        }

    }

}


// Display investigation results

function displayReport(data) {

    const report = document.getElementById("report");

    report.replaceChildren();

    const summary = document.createElement("h3");

    summary.textContent =
        `${data.total_issues} suspected issues`;

    report.appendChild(summary);

    const model = editor.getModel();

    const markers = data.mistakes.map(m => {

        const line = Math.max(
            1,
            Math.min(
                m.line || 1,
                model.getLineCount()
            )
        );

        return {

            startLineNumber: line,
            endLineNumber: line,
            startColumn: 1,

            endColumn: model.getLineMaxColumn(line),

            message: m.title + ": " + m.explanation,

            severity: monaco.MarkerSeverity.Warning

        };

    });

    monaco.editor.setModelMarkers(
        model,
        "bugquest",
        markers
    );

    if (data.total_issues === 0) {

        const message = document.createElement("p");

        message.textContent =
            "✨ No supported issues detected. Other errors may still exist.";

        report.appendChild(message);

        showPopup(
            "Investigation Complete",
            "No supported issues were detected!"
        );

        return;

    }

    data.mistakes.forEach((mistake, index) => {

        const card = document.createElement("div");

        card.className = "bug-card";

        const title = document.createElement("h3");

        title.textContent =
            `Case ${index + 1}: ${mistake.title}`;

        const line = document.createElement("p");

        line.textContent =
            `📍 Line ${mistake.line}`;

        card.append(title, line);

        const actions = [

            ["💡 Hint", mistake.hint],

            ["🧠 Explain", mistake.explanation],

            ["🔧 Fix", mistake.correction]

        ];

        actions.forEach(([label, message]) => {

            const button = document.createElement("button");

            button.textContent = label;

            button.onclick = () => {

                showPopup(
                    mistake.title,
                    message
                );

            };

            card.appendChild(button);

        });

        const jump = document.createElement("button");

        jump.textContent = "Go to line";

        jump.onclick = () => {

            const lineNumber = markers[index].startLineNumber;

            editor.revealLineInCenter(lineNumber);

            editor.setPosition({
                lineNumber,
                column: 1
            });

            editor.focus();

        };

        card.appendChild(jump);

        report.appendChild(card);

    });

}


// Start application

openPage("Dashboard");
updateXP();