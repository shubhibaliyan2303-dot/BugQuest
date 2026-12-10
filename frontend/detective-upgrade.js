let detectiveHistory = [];

try {

    detectiveHistory = JSON.parse(
        localStorage.getItem(
            "bugquest_detective_history"
        ) || "[]"
    );

    if (!Array.isArray(detectiveHistory)) {
        detectiveHistory = [];
    }

} catch {

    detectiveHistory = [];

}


function saveInvestigation(data) {

    detectiveHistory.push({

        date: new Date().toISOString(),

        lines: data.lines,

        total: data.total_issues,

        issues: data.mistakes.map(m => ({

            title: m.title,

            topic: m.topic || "General",

            severity: m.severity || "Warning"

        }))

    });

    detectiveHistory =
        detectiveHistory.slice(-100);

    try {

        localStorage.setItem(
            "bugquest_detective_history",
            JSON.stringify(detectiveHistory)
        );

    } catch (error) {

        console.warn(
            "Unable to save investigation history."
        );

    }

}


function detectiveNode(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {

        element.textContent = text;

    }

    if (className) {

        element.className = className;

    }

    return element;

}


function detectiveButton(label, action) {

    const button = detectiveNode(
        "button",
        label
    );

    button.onclick = action;

    return button;

}


function displayReport(data) {

    const report = document.getElementById(
        "report"
    );

    if (!report || !editor) return;

    report.replaceChildren();

    saveInvestigation(data);

    const mistakes = data.mistakes;

    const errors = mistakes.filter(
        m => m.severity === "Error"
    ).length;

    const warnings = mistakes.filter(
        m => (m.severity || "Warning")
            === "Warning"
    ).length;

    const suggestions = mistakes.filter(
        m => m.severity === "Suggestion"
    ).length;

    const heading = detectiveNode(
        "h2",
        "🔍 Investigation Report"
    );

    report.appendChild(heading);

    const summary = detectiveNode(
        "div",
        undefined,
        "detective-summary"
    );

    const counts = [

        ["Errors", errors, "error"],

        ["Warnings", warnings, "warning"],

        ["Suggestions", suggestions, "suggestion"]

    ];

    counts.forEach(([label, count, type]) => {

        const card = detectiveNode(
            "div",
            undefined,
            "detective-count " + type
        );

        card.append(

            detectiveNode("strong", count),

            detectiveNode("small", label)

        );

        summary.appendChild(card);

    });

    report.appendChild(summary);

    const model = editor.getModel();

    const markers = mistakes.map(m => {

        const line = Math.max(

            1,

            Math.min(
                m.line || 1,
                model.getLineCount()
            )

        );

        const severity =

            m.severity === "Error"

                ? monaco.MarkerSeverity.Error

                : m.severity === "Suggestion"

                    ? monaco.MarkerSeverity.Info

                    : monaco.MarkerSeverity.Warning;

        return {

            startLineNumber: line,

            endLineNumber: line,

            startColumn: 1,

            endColumn: model.getLineMaxColumn(line),

            message: m.title + ": " + m.explanation,

            severity: severity

        };

    });

    monaco.editor.setModelMarkers(
        model,
        "bugquest",
        markers
    );

    if (!mistakes.length) {

        report.appendChild(

            detectiveNode(
                "div",
                "✨ No supported issues detected. Your code may still contain other errors.",
                "detective-clean"
            )

        );

        showPopup(

            "Investigation Complete",

            "No supported issues were detected!"

        );

        return;

    }

    const filter = document.createElement(
        "select"
    );

    [
        "All",
        "Error",
        "Warning",
        "Suggestion"
    ].forEach(value => {

        const option = document.createElement(
            "option"
        );

        option.value = value;

        option.textContent = value;

        filter.appendChild(option);

    });

    report.appendChild(filter);

    const cases = detectiveNode("div");

    report.appendChild(cases);


    function renderCases() {

        cases.replaceChildren();

        mistakes.forEach((mistake, index) => {

            const severity =
                mistake.severity || "Warning";

            if (

                filter.value !== "All" &&

                filter.value !== severity

            ) return;

            const card = detectiveNode(

                "div",

                undefined,

                "detective-case " +
                severity.toLowerCase()

            );

            const badge = detectiveNode(

                "span",

                severity.toUpperCase(),

                "detective-badge"

            );

            const title = detectiveNode(

                "h3",

                mistake.title

            );

            const location = detectiveNode(

                "p",

                "📍 Line " + mistake.line +

                " • " +

                (mistake.topic || "General")

            );

            const explanation = detectiveNode(

                "p",

                mistake.explanation

            );

            card.append(

                badge,

                title,

                location,

                explanation

            );

            const controls = detectiveNode(

                "div",

                undefined,

                "detective-actions"

            );

            controls.append(

                detectiveButton(
                    "💡 Hint",
                    () => showPopup(
                        mistake.title,
                        mistake.hint
                    )
                ),

                detectiveButton(
                    "🧠 Explain",
                    () => showPopup(
                        mistake.title,
                        mistake.explanation
                    )
                ),

                detectiveButton(
                    "🔧 Suggested Fix",
                    () => showPopup(
                        "Suggested Correction",
                        mistake.correction
                    )
                ),

                detectiveButton(
                    "📍 Go to Line",
                    () => {

                        if (!editor) return;

                        const line =
                            markers[index].startLineNumber;

                        editor.revealLineInCenter(line);

                        editor.setPosition({

                            lineNumber: line,

                            column: 1

                        });

                        editor.focus();

                    }
                )

            );

            card.appendChild(controls);

            cases.appendChild(card);

        });

        if (!cases.children.length) {

            cases.textContent =
                "No issues in this category.";

        }

    }

    filter.onchange = renderCases;

    renderCases();

}