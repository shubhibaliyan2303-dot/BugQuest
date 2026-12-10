const defaultProgress = {
    xp: 0,
    solved: [],
    attempts: 0,
    mistakes: 0,
    mastery: {}
};

let progress;

try {
    progress = JSON.parse(
        localStorage.getItem("bugquest_progress")
    ) || structuredClone(defaultProgress);
} catch {
    progress = structuredClone(defaultProgress);
}

function saveProgress() {
    localStorage.setItem(
        "bugquest_progress",
        JSON.stringify(progress)
    );

    updateXP();
}

function getLevel() {
    return Math.floor(progress.xp / 100) + 1;
}

function updateXP() {
    document.getElementById("xp").textContent =
        `⚡ ${progress.xp} XP | Level ${getLevel()}`;
}

function recordAnswer(question, correct) {

    progress.attempts++;

    if (!correct) {
        progress.mistakes++;
        saveProgress();
        return;
    }

    if (progress.solved.includes(question.id)) {
        saveProgress();
        return;
    }

    const oldLevel = getLevel();

    progress.solved.push(question.id);
    progress.xp += question.xp;

    progress.mastery[question.topic] =
        (progress.mastery[question.topic] || 0) + 1;

    saveProgress();

    if (getLevel() > oldLevel) {
        showPopup(
            "🏆 LEVEL UP!",
            `Congratulations! You reached Level ${getLevel()}!`
        );
    } else {
        showPopup(
            "⚡ Challenge Completed",
            `You earned ${question.xp} XP!`
        );
    }
}

function openSkills() {

    content.innerHTML = `
        <div class="hero">
            <small>YOUR LEARNING JOURNEY</small>
            <h1>🌌 Skill Universe</h1>
            <p>Master concepts, unlock achievements and grow.</p>
        </div>

        <div class="grid">

            <div class="card">
                <h2>⚡ ${progress.xp}</h2>
                <p>Total XP</p>
            </div>

            <div class="card">
                <h2>Level ${getLevel()}</h2>
                <p>Current level</p>
            </div>

            <div class="card">
                <h2>${progress.solved.length}</h2>
                <p>Challenges completed</p>
            </div>

            <div class="card">
                <h2>${progress.attempts
                    ? Math.round(
                        (progress.attempts - progress.mistakes)
                        / progress.attempts * 100
                    )
                    : 0}%</h2>
                <p>Answer accuracy</p>
            </div>

        </div>

        <h2>Concept Progress</h2>

        <div class="grid" id="skill-cards"></div>

        <h2>🏆 Achievements</h2>

        <div class="grid" id="achievement-cards"></div>
    `;

    const topics = [
        "Collections",
        "Functions",
        "Recursion",
        "Loops",
        "Algorithms",
        "OOP"
    ];

    topics.forEach(topic => {

        const completed = progress.mastery[topic] || 0;

        const total = arenaQuestions.filter(
            q => q.topic === topic
        ).length;

        const percent = total
            ? Math.round(completed / total * 100)
            : 0;

        document.getElementById("skill-cards")
            .innerHTML += `
                <div class="card">
                    <h3>${topic}</h3>
                    <progress value="${percent}" max="100">
                    </progress>
                    <p>${completed}/${total} challenges</p>
                    <p>${percent}% completed</p>
                </div>
            `;
    });

    const achievements = [
        ["🐛", "First Bug", 1],
        ["🔍", "Bug Hunter", 3],
        ["⚔️", "Code Warrior", 5],
        ["👑", "Debug Master", 10]
    ];

    achievements.forEach(([icon, name, target]) => {

        const unlocked =
            progress.solved.length >= target;

        document.getElementById("achievement-cards")
            .innerHTML += `
                <div class="card"
                     style="opacity:${unlocked ? 1 : 0.45}">
                    <h1>${unlocked ? icon : "🔒"}</h1>
                    <h3>${name}</h3>
                    <p>${unlocked
                        ? "Achievement unlocked!"
                        : `Complete ${target} challenges`
                    }</p>
                </div>
            `;
    });
}