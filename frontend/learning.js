let learningHistory = [];

try {

    learningHistory = JSON.parse(
        localStorage.getItem(
            "bugquest_learning_history"
        ) || "[]"
    );

    if (!Array.isArray(learningHistory)) {
        learningHistory = [];
    }

} catch {

    learningHistory = [];

}


function saveLearningHistory() {

    learningHistory =
        learningHistory.slice(-500);

    localStorage.setItem(
        "bugquest_learning_history",
        JSON.stringify(learningHistory)
    );

}


// Track every challenge attempt

const previousRecordAnswer = recordAnswer;

recordAnswer = function (question, correct) {

    learningHistory.push({

        id: question.id,

        title: question.title,

        topic: question.topic,

        difficulty: question.difficulty,

        mode: question.mode || "Predict the Output",

        correct: correct,

        date: new Date().toISOString()

    });

    try {

        saveLearningHistory();

    } catch (error) {

        console.warn("Learning history could not be saved.");

    }

    previousRecordAnswer(question, correct);

};


// Calculate topic-wise performance

function getTopicPerformance() {

    const topics = [
        ...new Set(
            arenaQuestions.map(q => q.topic)
        )
    ];

    return topics.map(topic => {

        const attempts = learningHistory.filter(
            item => item.topic === topic
        );

        const correct = attempts.filter(
            item => item.correct
        ).length;

        const total = arenaQuestions.filter(
            q => q.topic === topic
        ).length;

        const completed = arenaQuestions.filter(

            q => q.topic === topic &&

            progress.solved.includes(q.id)

        ).length;

        const accuracy = attempts.length

            ? Math.round(
                correct / attempts.length * 100
            )

            : null;

        return {

            topic,

            attempts: attempts.length,

            correct,

            incorrect: attempts.length - correct,

            accuracy,

            completed,

            total,

            completion: total

                ? Math.round(completed / total * 100)

                : 0

        };

    });

}


// Analyse mistakes from Bug Detective

function getFrequentMistakes() {

    const counts = new Map();

    detectiveHistory.forEach(report => {

        (report.issues || []).forEach(issue => {

            if (issue.severity === "Suggestion") {
                return;
            }

            const key = issue.title;

            if (!counts.has(key)) {

                counts.set(key, {

                    title: issue.title,

                    topic: issue.topic,

                    count: 0

                });

            }

            counts.get(key).count++;

        });

    });

    return [...counts.values()].sort(
        (a, b) => b.count - a.count
    );

}


// Identify topics that need practice

function getWeakTopics() {

    return getTopicPerformance()

        .filter(item =>

            item.attempts >= 2 &&

            item.accuracy < 70

        )

        .sort(
            (a, b) => a.accuracy - b.accuracy
        );

}


// Generate personalized recommendations

function getLearningRecommendations() {

    const performance = getTopicPerformance();

    const mistakes = getFrequentMistakes();

    const unsolved = arenaQuestions.filter(
        q => !progress.solved.includes(q.id)
    );

    return unsolved.map(question => {

        const topic = performance.find(
            item => item.topic === question.topic
        );

        let score = 0;

        let reason = "Explore a new challenge.";

        if (topic && topic.attempts === 0) {

            score += 25;

            reason = "Explore a less-practised topic.";

        }

        if (

            topic &&

            topic.accuracy !== null &&

            topic.accuracy < 70

        ) {

            score += 50;

            reason =
                "Improve your accuracy in " +
                question.topic + ".";

        }

        const relatedMistakes = mistakes.filter(
            item => item.topic === question.topic
        );

        const mistakeCount = relatedMistakes.reduce(
            (sum, item) => sum + item.count,
            0
        );

        if (mistakeCount > 0) {

            score += Math.min(
                mistakeCount * 10,
                40
            );

            reason =
                "Practise concepts related to your detected mistakes.";

        }

        if (
            question.difficulty === "Intermediate"
        ) {

            score += 10;

        }

        if (
            question.difficulty === "Boss Battle"
        ) {

            score -= 15;

        }

        return {

            question,

            score,

            reason

        };

    })

    .sort((a, b) => b.score - a.score)

    .slice(0, 3);

}


// Open a recommended challenge

function launchLearningChallenge(id) {

    const index = arenaQuestions.findIndex(
        q => q.id === id
    );

    if (index === -1) return;

    arenaMode = "All";

    arenaDifficulty = "All";

    arenaTopic = "All";

    currentChallenge = index;

    openPage("Battle Arena");

}


// Safe HTML element creation

function learningNode(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {

        element.textContent = text;

    }

    if (className) {

        element.className = className;

    }

    return element;

}


// Upgrade Skill Universe

const previousSkillsPage = openSkills;

openSkills = function () {

    previousSkillsPage();

    const section = learningNode(

        "section",

        undefined,

        "learning-section"

    );

    content.appendChild(section);

    section.innerHTML = `

        <div class="hero">

            <small>PERSONALIZED LEARNING</small>

            <h1>🧠 Learning Intelligence</h1>

            <p>
                Discover your strengths,
                improve weaker concepts and
                choose your next challenge.
            </p>

        </div>

        <div class="grid"
             id="learning-overview">
        </div>

        <h2>📊 Topic Performance</h2>

        <div class="grid"
             id="learning-topics">
        </div>

        <h2>🎯 Areas to Improve</h2>

        <div id="learning-weak-topics">
        </div>

        <h2>🔍 Frequent Detected Mistakes</h2>

        <div id="learning-mistakes">
        </div>

        <h2>✨ Recommended Challenges</h2>

        <div class="grid"
             id="learning-recommendations">
        </div>

        <h2>📅 Recent Learning Activity</h2>

        <div id="learning-activity">
        </div>

        <div class="visual-controls">

            <button onclick="downloadLearningReport()">
                📥 Download Learning Report
            </button>

        </div>

    `;

    renderLearningOverview();

    renderLearningTopics();

    renderWeakTopics();

    renderFrequentMistakes();

    renderLearningRecommendations();

    renderLearningActivity();

};


function renderLearningOverview() {

    const panel = document.getElementById(
        "learning-overview"
    );

    const correct = learningHistory.filter(
        item => item.correct
    ).length;

    const accuracy = learningHistory.length

        ? Math.round(
            correct / learningHistory.length * 100
        ) + "%"

        : "—";

    const stats = [

        ["🎯", learningHistory.length, "Tracked Attempts"],

        ["📈", accuracy, "Practice Accuracy"],

        ["🔍", detectiveHistory.length, "Investigations"],

        ["🧠", getWeakTopics().length, "Topics to Improve"]

    ];

    stats.forEach(([icon, value, label]) => {

        const card = learningNode(
            "div",
            undefined,
            "card"
        );

        card.append(

            learningNode("h2", icon + " " + value),

            learningNode("p", label)

        );

        panel.appendChild(card);

    });

}


function renderLearningTopics() {

    const panel = document.getElementById(
        "learning-topics"
    );

    getTopicPerformance().forEach(item => {

        const card = learningNode(
            "div",
            undefined,
            "card learning-topic"
        );

        let status = "Not practised";

        let color = "#94a3b8";

        if (item.attempts > 0) {

            if (item.accuracy >= 80) {

                status = "High accuracy";

                color = "#86efac";

            } else if (item.accuracy >= 60) {

                status = "Developing";

                color = "#facc15";

            } else {

                status = "Needs practice";

                color = "#fda4af";

            }

        }

        const heading = learningNode(
            "h3",
            item.topic
        );

        const badge = learningNode(
            "p",
            status
        );

        badge.style.color = color;

        const accuracy = learningNode(

            "p",

            "Accuracy: " +

            (item.accuracy === null

                ? "Not available"

                : item.accuracy + "%")

        );

        const bar = document.createElement(
            "progress"
        );

        bar.max = 100;

        bar.value = item.completion;

        card.append(

            heading,

            badge,

            accuracy,

            bar,

            learningNode(

                "p",

                `${item.completed}/${item.total} challenges completed`

            ),

            learningNode(

                "small",

                `${item.attempts} tracked attempts`

            )

        );

        panel.appendChild(card);

    });

}


function renderWeakTopics() {

    const panel = document.getElementById(
        "learning-weak-topics"
    );

    const weak = getWeakTopics();

    if (!weak.length) {

        panel.appendChild(

            learningNode(

                "div",

                "No weak topics identified yet. Complete more challenges to build your learning profile.",

                "learning-message"

            )

        );

        return;

    }

    weak.forEach(item => {

        const card = learningNode(

            "div",

            undefined,

            "learning-message learning-warning"

        );

        card.append(

            learningNode("h3", item.topic),

            learningNode(

                "p",

                `Accuracy: ${item.accuracy}% • ${item.incorrect} incorrect attempts`

            ),

            learningNode(

                "p",

                "Review this concept and try related challenges."

            )

        );

        panel.appendChild(card);

    });

}


function renderFrequentMistakes() {

    const panel = document.getElementById(
        "learning-mistakes"
    );

    const mistakes = getFrequentMistakes();

    if (!mistakes.length) {

        panel.textContent =
            "Investigate code to discover recurring patterns.";

        return;

    }

    mistakes.slice(0, 5).forEach(item => {

        const card = learningNode(

            "div",

            undefined,

            "learning-mistake"

        );

        const heading = learningNode(

            "strong",

            item.title

        );

        const details = learningNode(

            "p",

            `${item.topic} • Detected ${item.count} times`

        );

        const bar = document.createElement(
            "progress"
        );

        bar.max = mistakes[0].count;

        bar.value = item.count;

        card.append(heading, details, bar);

        panel.appendChild(card);

    });

}


function renderLearningRecommendations() {

    const panel = document.getElementById(
        "learning-recommendations"
    );

    const recommendations =
        getLearningRecommendations();

    if (!recommendations.length) {

        panel.textContent =
            "All available challenges are completed!";

        return;

    }

    recommendations.forEach(item => {

        const question = item.question;

        const card = learningNode(

            "div",

            undefined,

            "card learning-recommendation"

        );

        const button = learningNode(

            "button",

            "Start Challenge →"

        );

        button.onclick = () =>
            launchLearningChallenge(question.id);

        card.append(

            learningNode("h3", "⚔️ " + question.title),

            learningNode(

                "small",

                question.topic + " • " +
                question.difficulty

            ),

            learningNode("p", item.reason),

            learningNode("p", "⚡ " + question.xp + " XP"),

            button

        );

        panel.appendChild(card);

    });

}


function renderLearningActivity() {

    const panel = document.getElementById(
        "learning-activity"
    );

    const recent = learningHistory

        .slice(-10)

        .reverse();

    if (!recent.length) {

        panel.textContent =
            "Your future challenge attempts will appear here.";

        return;

    }

    recent.forEach(item => {

        const row = learningNode(

            "div",

            undefined,

            "learning-activity-row"

        );

        const status = learningNode(

            "strong",

            item.correct ? "✓" : "✗"

        );

        status.style.color = item.correct

            ? "#86efac"

            : "#fda4af";

        const details = learningNode("div");

        details.append(

            learningNode("strong", item.title),

            learningNode(

                "p",

                item.topic + " • " +
                new Date(item.date).toLocaleString()

            )

        );

        row.append(status, details);

        panel.appendChild(row);

    });

}


// Export a personalized report

function downloadLearningReport() {

    const topics = getTopicPerformance();

    const mistakes = getFrequentMistakes();

    const recommendations =
        getLearningRecommendations();

    const lines = [

        "BUGQUEST - PERSONALIZED LEARNING REPORT",

        "======================================",

        "Generated: " + new Date().toLocaleString(),

        "",

        "Total XP: " + progress.xp,

        "Level: " + getLevel(),

        "Completed Challenges: " +
            progress.solved.length,

        "Tracked Attempts: " +
            learningHistory.length,

        "",

        "TOPIC PERFORMANCE",

        "-----------------"

    ];

    topics.forEach(item => {

        lines.push(

            "",

            item.topic,

            "Attempts: " + item.attempts,

            "Accuracy: " +

                (item.accuracy === null

                    ? "Not available"

                    : item.accuracy + "%"),

            "Completed: " +

                item.completed + "/" + item.total

        );

    });

    lines.push("", "FREQUENT DETECTED MISTAKES");

    mistakes.forEach(item => {

        lines.push(

            item.title + ": " + item.count

        );

    });

    lines.push("", "RECOMMENDED CHALLENGES");

    recommendations.forEach(item => {

        lines.push(

            item.question.title,

            item.reason,

            ""

        );

    });

    lines.push(

        "Note: Recommendations are rule-based.",

        "Detected patterns may not always be actual bugs."

    );

    const blob = new Blob(

        [lines.join("\n")],

        {type: "text/plain;charset=utf-8"}

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "BugQuest_Learning_Report.txt";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(
        () => URL.revokeObjectURL(url),
        1000
    );

}


// Improve Battle Arena recommendations

recommendArena = function () {

    const recommendations =
        getLearningRecommendations();

    if (!recommendations.length) {

        showPopup(

            "🏆 All Challenges Completed",

            "You have completed all available challenges."

        );

        return;

    }

    const best = recommendations[0];

    launchLearningChallenge(
        best.question.id
    );

    showPopup(

        "✨ Personalized Challenge",

        best.question.title +

        "\n\n" +

        best.reason

    );

};