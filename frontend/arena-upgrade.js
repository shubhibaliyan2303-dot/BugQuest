const arenaIcons = {
    "Predict the Output": "💻",
    "Bug Hunt": "🐛",
    "Fix the Code": "🔧",
    "Code from Scratch": "👨‍💻",
    "Missing Code": "🧩",
    "Code Reconstruction": "🔀",
    "Optimization Lab": "⚡",
    "Boss Battles": "⚔️"
};
arenaQuestions.push(...extraChallenges);

let arenaMode = "All";
let arenaDifficulty = "All";
let arenaTopic = "All";
let hintStage = 0;


function modeOf(q) {

    return q.mode ||
        (q.difficulty === "Boss Battle"
            ? "Boss Battles"
            : "Predict the Output");

}


function filteredArena() {

    return arenaQuestions.filter(q =>

        (arenaMode === "All" ||
            modeOf(q) === arenaMode)

        &&

        (arenaDifficulty === "All" ||
            q.difficulty === arenaDifficulty)

        &&

        (arenaTopic === "All" ||
            q.topic === arenaTopic)

    );

}


function arenaOptions(values, selected) {

    return ["All", ...values].map(v =>

        `<option ${v === selected ? "selected" : ""}>
            ${v}
        </option>`

    ).join("");

}


openArena = function () {

    const modes = [
        ...new Set(arenaQuestions.map(modeOf))
    ];

    const difficulties = [
        ...new Set(arenaQuestions.map(q => q.difficulty))
    ];

    const topics = [
        ...new Set(arenaQuestions.map(q => q.topic))
    ];

    content.innerHTML = `

        <div class="hero">

            <small>CHALLENGE HUB</small>

            <h1>⚔️ Battle Arena 2.0</h1>

            <p>
                Explore ${arenaQuestions.length}
                challenges across ${modes.length} modes.
            </p>

            <button onclick="recommendArena()">
                ✨ Recommend a Challenge
            </button>

        </div>

        <div class="grid">

            ${modes.map(m => `

                <div class="card clickable"
                     onclick="chooseArenaMode('${m}')">

                    <div style="font-size:32px; margin-bottom:12px;">
    ${arenaIcons[m] || "🎯"}
</div>

<h3>${m}</h3>

                    <p>
                        ${arenaQuestions.filter(
                            q => modeOf(q) === m
                        ).length} challenges
                    </p>

                </div>

            `).join("")}

        </div>

        <div style="
            margin-top:20px;
            display:flex;
            gap:12px;
            flex-wrap:wrap;
        ">

            <label>
                Mode

                <select onchange="
                    arenaMode=this.value;
                    refreshArena();
                ">

                    ${arenaOptions(modes, arenaMode)}

                </select>

            </label>

            <label>
                Difficulty

                <select onchange="
                    arenaDifficulty=this.value;
                    refreshArena();
                ">

                    ${arenaOptions(
                        difficulties,
                        arenaDifficulty
                    )}

                </select>

            </label>

            <label>
                Topic

                <select onchange="
                    arenaTopic=this.value;
                    refreshArena();
                ">

                    ${arenaOptions(topics, arenaTopic)}

                </select>

            </label>

        </div>

        <div id="arena-selection"></div>

        <div id="challenge-area"></div>

    `;

    refreshArena();

};


function chooseArenaMode(mode) {

    arenaMode = mode;
    arenaDifficulty = "All";
    arenaTopic = "All";

    openArena();

}


function refreshArena() {

    const list = filteredArena();

    const selection = document.getElementById(
        "arena-selection"
    );

    if (!list.length) {

        selection.textContent =
            "No matching challenges.";

        document.getElementById(
            "challenge-area"
        ).replaceChildren();

        return;

    }

    if (!list.includes(
        arenaQuestions[currentChallenge]
    )) {

        currentChallenge =
            arenaQuestions.indexOf(list[0]);

    }

    selection.innerHTML = `

        <select id="challenge-select"
                onchange="selectChallenge(this.value)">

            ${list.map(q => `

                <option value="${
                    arenaQuestions.indexOf(q)
                }">

                    ${progress.solved.includes(q.id)
                        ? "✓ " : ""}

                    ${q.title}

                </option>

            `).join("")}

        </select>

    `;

    document.getElementById(
        "challenge-select"
    ).value = currentChallenge;

    renderChallenge();

}


const originalRenderChallenge = renderChallenge;


renderChallenge = function () {

    hintStage = 0;

    originalRenderChallenge();

    const q = arenaQuestions[currentChallenge];

    const area = document.getElementById(
        "challenge-area"
    );

    area.querySelector(
        ".studio-layout > .card:nth-child(2) h2"
    ).textContent =
        q.prompt || "Predict the exact output";

    document.getElementById(
        "challenge-answer"
    ).placeholder = "Enter your answer...";

};


showChallengeHint = function () {

    const q = arenaQuestions[currentChallenge];

    hintStage++;

    showPopup(

        hintStage === 1
            ? "💡 Hint"
            : "🧠 Concept Clue",

        hintStage === 1
            ? q.hint
            : q.explanation

    );

};


nextChallenge = function () {

    const list = filteredArena();

    if (!list.length) return;

    const index = list.indexOf(
        arenaQuestions[currentChallenge]
    );

    currentChallenge = arenaQuestions.indexOf(

        list[(index + 1) % list.length]

    );

    refreshArena();

};


submitChallenge = function () {

    const q = arenaQuestions[currentChallenge];

    const input = document.getElementById(
        "challenge-answer"
    );

    const feedback = document.getElementById(
        "challenge-feedback"
    );

    if (!input.value.trim()) {

        showPopup(
            "Empty Answer",
            "Enter your answer first."
        );

        return;

    }

    const flexible = [

        "Code Reconstruction",
        "Bug Hunt",
        "Missing Code",
        "Optimization Lab"

    ].includes(modeOf(q));

    const norm = s => flexible

        ? s.trim()
            .replace(/\s+/g, " ")
            .toLowerCase()

        : normalizeAnswer(s);

    const correct =
        norm(input.value) === norm(q.answer);

    recordAnswer(q, correct);

    feedback.style.color = correct

        ? "#86efac"
        : "#fda4af";

    feedback.textContent = correct

        ? "✓ Correct! " + q.explanation
        : "Not quite. Try again.";

    if (correct) {

        const option = document.querySelector(
            "#challenge-select option:checked"
        );

        if (option) {

            option.textContent =
                "✓ " + q.title;

        }

    } else {

        showPopup(
            "🔍 Another Attempt",
            q.hint
        );

    }

};


function recommendArena() {

    const unsolved = arenaQuestions.filter(

        q => !progress.solved.includes(q.id)

    );

    if (!unsolved.length) {

        showPopup(
            "🏆 All Challenges Completed",
            "Revisit any challenge to practise."
        );

        return;

    }

    unsolved.sort((a, b) =>

        (progress.mastery[a.topic] || 0)

        -

        (progress.mastery[b.topic] || 0)

        ||

        a.xp - b.xp

    );

    arenaMode = "All";
    arenaDifficulty = "All";
    arenaTopic = "All";

    currentChallenge =
        arenaQuestions.indexOf(unsolved[0]);

    openArena();

    showPopup(

        "✨ Recommended Challenge",

        unsolved[0].title +
        " — practise " +
        unsolved[0].topic + "."

    );

}