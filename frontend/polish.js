const finalModules = [

    {
        icon: "💻",
        name: "Code Studio",
        description: "Write Python code in your interactive coding workspace.",
        label: "DEVELOP"
    },

    {
        icon: "🔍",
        name: "Bug Detective",
        description: "Investigate mistakes and discover suggested corrections.",
        label: "INVESTIGATE"
    },

    {
        icon: "🧬",
        name: "Visual Debugger",
        description: "Explore execution, memory references and function calls.",
        label: "VISUALIZE"
    },

    {
        icon: "⚔️",
        name: "Battle Arena",
        description: "Solve programming challenges and earn XP.",
        label: "CHALLENGE"
    },

    {
        icon: "🌌",
        name: "Skill Universe",
        description: "Track your progress and discover areas to improve.",
        label: "PROGRESS"
    },

    {
        icon: "🧠",
        name: "Smart Mentor",
        description: "Explore programming concepts and personalized guidance.",
        label: "LEARN"
    }

];


function buildFinalNavigation() {

    navigation.replaceChildren();

    const home = document.createElement("button");

    home.textContent = "🏠 Dashboard";

    home.dataset.page = "Dashboard";

    home.onclick = () => openPage("Dashboard");

    navigation.appendChild(home);

    finalModules.forEach(module => {

        const button = document.createElement("button");

        button.textContent =
            module.icon + " " + module.name;

        button.dataset.page = module.name;

        button.onclick = () =>
            openPage(module.name);

        navigation.appendChild(button);

    });

    const footer = document.createElement("div");

    footer.className = "sidebar-footer";

    footer.innerHTML = `

        <span class="online-dot"></span>

        Local Learning Workspace

        <p>BugQuest • Version 1.0</p>

    `;

    navigation.appendChild(footer);

}


function openFinalDashboard() {

    const accuracy = progress.attempts

        ? Math.round(

            (progress.attempts - progress.mistakes)
            / progress.attempts * 100

        ) + "%"

        : "—";

    const levelProgress = progress.xp % 100;

    content.innerHTML = `

        <div class="dashboard-hero">

            <div class="hero-orbit orbit-one"></div>

            <div class="hero-orbit orbit-two"></div>

            <div class="dashboard-hero-content">

                <span class="dashboard-label">
                    YOUR INTERACTIVE CODING UNIVERSE
                </span>

                <h1>
                    Break it.<br>
                    Fix it.<br>
                    <span>Master it.</span>
                </h1>

                <p>
                    Turn programming mistakes into
                    meaningful learning experiences.
                </p>

                <div class="dashboard-actions">

                    <button onclick="openPage('Code Studio')">
                        💻 Start Coding →
                    </button>

                    <button class="secondary-button"
                            onclick="openPage('Battle Arena')">
                        ⚔️ Enter Battle Arena
                    </button>

                </div>

            </div>

        </div>

        <div class="grid dashboard-stats">

            <div class="card dashboard-stat">

                <span>⚡ TOTAL EXPERIENCE</span>

                <h1>${progress.xp}</h1>

                <p>Experience points earned</p>

            </div>

            <div class="card dashboard-stat">

                <span>🏆 CURRENT LEVEL</span>

                <h1>${getLevel()}</h1>

                <progress
                    value="${levelProgress}"
                    max="100">
                </progress>

                <p>${100 - levelProgress} XP to next level</p>

            </div>

            <div class="card dashboard-stat">

                <span>🎯 CHALLENGES COMPLETED</span>

                <h1>
                    ${progress.solved.length}
                    <small>/ ${arenaQuestions.length}</small>
                </h1>

                <p>Keep exploring new concepts</p>

            </div>

            <div class="card dashboard-stat">

                <span>📈 PRACTICE ACCURACY</span>

                <h1>${accuracy}</h1>

                <p>Across recorded challenge attempts</p>

            </div>

        </div>

        <div class="dashboard-section-title">

            <div>

                <small>CHOOSE YOUR PATH</small>

                <h2>Explore Your Universe</h2>

            </div>

        </div>

        <div class="grid dashboard-modules">

            ${finalModules.map(module => `

                <div class="card final-module">

                    <div class="module-icon">
                        ${module.icon}
                    </div>

                    <small>${module.label}</small>

                    <h2>${module.name}</h2>

                    <p>${module.description}</p>

                    <button class="module-link"
                            onclick="openPage('${module.name}')">

                        Explore →

                    </button>

                </div>

            `).join("")}

        </div>

        <div class="dashboard-section-title">

            <div>

                <small>PERSONALIZED PRACTICE</small>

                <h2>Your Next Challenge</h2>

            </div>

        </div>

        <div id="dashboard-recommendation"></div>

        <footer class="dashboard-footer">

            <strong>⚡ BugQuest</strong>

            <p>Learn through exploration, practice and mistakes.</p>

            <small>
                Interactive Python learning platform • Local prototype
            </small>

        </footer>

    `;

    renderDashboardRecommendation();

}


function renderDashboardRecommendation() {

    const panel = document.getElementById(
        "dashboard-recommendation"
    );

    const recommendations =
        getLearningRecommendations();

    if (!recommendations.length) {

        panel.innerHTML = `

            <div class="card">

                <h2>🏆 All Challenges Completed</h2>

                <p>Revisit any challenge to revise your concepts.</p>

            </div>

        `;

        return;

    }

    const item = recommendations[0];

    const question = item.question;

    const card = document.createElement("div");

    card.className = "card dashboard-recommendation";

    const details = document.createElement("div");

    const title = document.createElement("h2");

    title.textContent = "⚔️ " + question.title;

    const reason = document.createElement("p");

    reason.textContent = item.reason;

    const metadata = document.createElement("small");

    metadata.textContent =

        question.topic + " • " +

        question.difficulty + " • " +

        question.xp + " XP";

    details.append(title, reason, metadata);

    const button = document.createElement("button");

    button.textContent = "Accept Challenge →";

    button.onclick = () =>
        launchLearningChallenge(question.id);

    card.append(details, button);

    panel.appendChild(card);

}


// Improve page navigation

const previousFinalOpenPage = openPage;

openPage = function (name) {

    if (name === "AI Mentor") {

        name = "Smart Mentor";

    }

    if (name === "Campus League") {

        name = "Dashboard";

    }

    if (typeof stopJudge === "function") {

        stopJudge();

    }

    previousFinalOpenPage(name);

    if (name === "Dashboard") {

        openFinalDashboard();

    }

    document.querySelectorAll(
        "#navigation button"
    ).forEach(button => {

        button.classList.toggle(

            "active",

            button.dataset.page === name

        );

    });

    content.classList.remove("page-enter");

    void content.offsetWidth;

    content.classList.add("page-enter");

    window.scrollTo(0, 0);

};


// Improve popup appearance

const popupDialog = document.getElementById("popup");

if (popupDialog) {

    popupDialog.classList.add("final-popup");

    popupDialog.addEventListener("click", event => {

        if (event.target !== popupDialog) return;

        const rect = popupDialog.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) {

            popupDialog.close();

        }

    });

}


// Initialize the final interface

buildFinalNavigation();

openPage("Dashboard");

updateXP();