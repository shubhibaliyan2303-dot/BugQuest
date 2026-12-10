const mentorConcepts = [

    {
        name: "List Aliasing",
        topic: "Collections",
        keywords: [
            "aliasing", "alias", "reference",
            "shared memory", "copy"
        ],
        explanation:
            "Assignment does not create a new list. Both variables can refer to the same object.",
        example: `a = [1, 2]
b = a
b.append(3)

print(a)

# Output: [1, 2, 3]`,
        solution:
            "Use a.copy() when you need an independent outer list.",
        tip:
            "For nested collections, explore deepcopy()."
    },

    {
        name: "Shallow and Deep Copy",
        topic: "Collections",
        keywords: [
            "shallow", "deepcopy",
            "deep copy", "nested"
        ],
        explanation:
            "A shallow copy creates a new outer collection but shares nested objects. A deep copy recursively copies supported nested objects.",
        example: `import copy

a = [[1, 2]]
b = a.copy()
c = copy.deepcopy(a)

b[0].append(3)

print(a)
print(c)

# [[1, 2, 3]]
# [[1, 2]]`,
        solution:
            "Use deepcopy when nested mutable objects must be independent.",
        tip:
            "Deep copying can consume additional memory."
    },

    {
        name: "Mutable Default Arguments",
        topic: "Functions",
        keywords: [
            "mutable default", "default argument",
            "shared default"
        ],
        explanation:
            "Python evaluates default arguments when a function is defined, not every time it is called.",
        example: `def add(x, items=None):
    if items is None:
        items = []

    items.append(x)
    return items

print(add(1))
print(add(2))

# [1]
# [2]`,
        solution:
            "Use None as the default and create the collection inside the function.",
        tip:
            "Avoid mutable defaults unless sharing state is intentional."
    },

    {
        name: "Recursion",
        topic: "Recursion",
        keywords: [
            "recursion", "recursive",
            "factorial", "base case",
            "recursionerror"
        ],
        explanation:
            "Recursion occurs when a function calls itself. Each call has its own local variables and execution frame.",
        example: `def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(5))

# 120`,
        solution:
            "Define a base case and ensure every recursive call moves toward it.",
        tip:
            "Use the Dynamic Visualizer to observe the call stack."
    },

    {
        name: "Loop Boundaries",
        topic: "Loops",
        keywords: [
            "loop", "range", "off-by-one",
            "indexerror", "index"
        ],
        explanation:
            "Python indexing begins at zero. The stop value of range() is excluded.",
        example: `a = [10, 20, 30]

for i in range(len(a)):
    print(a[i])

# 10
# 20
# 30`,
        solution:
            "Check that every index is between zero and len(a)-1 when using non-negative indices.",
        tip:
            "Use direct iteration when you do not need indices."
    },

    {
        name: "Infinite Loops",
        topic: "Loops",
        keywords: [
            "infinite", "while",
            "termination", "stuck"
        ],
        explanation:
            "An infinite loop continues because its condition never becomes false and no exit is reached.",
        example: `i = 0

while i < 5:
    print(i)
    i += 1`,
        solution:
            "Update the variables controlling the loop or provide an appropriate exit condition.",
        tip:
            "Trace the condition after every iteration."
    },

    {
        name: "Identity and Equality",
        topic: "Operators",
        keywords: [
            "identity", "equality",
            "comparison", "is operator"
        ],
        explanation:
            "The == operator compares values. The is operator checks whether two references point to the same object.",
        example: `a = [1, 2]
b = [1, 2]

print(a == b)
print(a is b)

# True
# False`,
        solution:
            "Use == for value comparisons and is for intentional identity checks.",
        tip:
            "Use is None when checking for None."
    },

    {
        name: "Exception Handling",
        topic: "Exceptions",
        keywords: [
            "exception", "try", "except",
            "zerodivisionerror", "valueerror"
        ],
        explanation:
            "Exceptions represent problems encountered during program execution. They can be handled using try and except.",
        example: `try:
    result = 10 / 0

except ZeroDivisionError:
    print("Cannot divide by zero")`,
        solution:
            "Handle specific expected exceptions instead of catching everything.",
        tip:
            "Read the exception type and message before changing your code."
    },

    {
        name: "Time Complexity",
        topic: "Algorithms",
        keywords: [
            "complexity", "big o",
            "optimization", "efficient",
            "performance"
        ],
        explanation:
            "Time complexity describes how an algorithm's computational work grows as its input size increases.",
        example: `# O(n)

for x in a:
    print(x)

# O(n^2)

for x in a:
    for y in a:
        print(x, y)`,
        solution:
            "Identify repeated operations and consider more suitable algorithms or data structures.",
        tip:
            "Passing test cases does not guarantee an optimal algorithm."
    },

    {
        name: "Object-Oriented Programming",
        topic: "OOP",
        keywords: [
            "oop", "class", "object",
            "instance", "self"
        ],
        explanation:
            "A class defines a structure and behaviour. An instance is an individual object created from that class.",
        example: `class Student:

    def __init__(self, name):
        self.name = name

a = Student("A")
b = Student("B")

print(a.name)
print(b.name)`,
        solution:
            "Use instance attributes for data that should belong to individual objects.",
        tip:
            "Mutable class attributes may be shared across instances."
    },

    {
        name: "Dictionary Frequency Counting",
        topic: "Collections",
        keywords: [
            "dictionary", "frequency",
            "count", "hashmap"
        ],
        explanation:
            "A dictionary stores key-value pairs and can efficiently track the frequency of elements.",
        example: `a = ["a", "b", "a"]
counts = {}

for x in a:
    counts[x] = counts.get(x, 0) + 1

print(counts)

# {'a': 2, 'b': 1}`,
        solution:
            "Initialize missing counts to zero and increment them.",
        tip:
            "Dictionary keys must be hashable."
    },

    {
        name: "Syntax Errors",
        topic: "Syntax",
        keywords: [
            "syntax", "indentation",
            "syntaxerror", "indentationerror"
        ],
        explanation:
            "A syntax error occurs when code does not follow Python's grammatical rules.",
        example: `if 5 > 2:
    print("Correct syntax")`,
        solution:
            "Check indentation, colons, brackets and quotation marks.",
        tip:
            "The reported line may be near the actual mistake."
    }

];


let mentorMessages = [];

let activeMentorConcept = null;


function findMentorConcept(question) {

    const query = question.toLowerCase();

    const matches = mentorConcepts.map(concept => {

        let score = 0;

        if (
            query.includes(
                concept.name.toLowerCase()
            )
        ) {
            score += 10;
        }

        concept.keywords.forEach(keyword => {

            if (query.includes(keyword)) {
                score += keyword.length;
            }

        });

        return {concept, score};

    });

    matches.sort(
        (a, b) => b.score - a.score
    );

    return matches[0].score > 0

        ? matches[0].concept

        : null;

}


function mentorNode(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;

}


function addMentorMessage(role, message) {

    mentorMessages.push({

        role,

        message

    });

    mentorMessages = mentorMessages.slice(-60);

    renderMentorMessages();

}


function renderMentorMessages() {

    const panel = document.getElementById(
        "mentor-messages"
    );

    if (!panel) return;

    panel.replaceChildren();

    mentorMessages.forEach(item => {

        const message = mentorNode(

            "div",

            undefined,

            "mentor-message " + item.role

        );

        message.append(

            mentorNode(

                "strong",

                item.role === "user"

                    ? "You"

                    : "🧠 BugQuest Mentor"

            ),

            mentorNode(

                "p",

                item.message

            )

        );

        panel.appendChild(message);

    });

    panel.scrollTop = panel.scrollHeight;

}


function explainMentorConcept(concept) {

    activeMentorConcept = concept;

    return (

        concept.name + "\n\n" +

        "CONCEPT\n" +

        concept.explanation + "\n\n" +

        "PYTHON EXAMPLE\n" +

        concept.example + "\n\n" +

        "HOW TO APPROACH IT\n" +

        concept.solution + "\n\n" +

        "LEARNING TIP\n" +

        concept.tip

    );

}


function mentorLearningAdvice() {

    const weak = getWeakTopics();

    const recommendations =
        getLearningRecommendations();

    let response = "YOUR LEARNING PLAN\n\n";

    if (weak.length) {

        response += "Focus on these topics:\n";

        weak.slice(0, 3).forEach(item => {

            response +=

                "• " + item.topic +

                " — " + item.accuracy +

                "% tracked accuracy\n";

        });

    } else {

        response +=

            "There is not enough evidence of weak topics yet. Explore different challenge modes.\n";

    }

    response += "\nRECOMMENDED PRACTICE\n";

    recommendations.forEach(item => {

        response +=

            "• " + item.question.title +

            "\n  " + item.reason + "\n";

    });

    if (!recommendations.length) {

        response +=

            "All available challenges are completed. Revisit difficult concepts for revision.";

    }

    return response;

}


function mentorMistakeAdvice() {

    const mistakes = getFrequentMistakes();

    if (!mistakes.length) {

        return (

            "No recurring detected mistakes yet.\n\n" +

            "Open Bug Detective and investigate some Python code first."

        );

    }

    let response = "YOUR DETECTED PATTERNS\n\n";

    mistakes.slice(0, 3).forEach(item => {

        response +=

            item.title +

            "\nDetected: " + item.count +

            " times\n";

        const concept = findMentorConcept(
            item.title
        );

        if (concept) {

            response +=

                concept.solution + "\n";

        }

        response += "\n";

    });

    response +=

        "Remember: a detected pattern may be intentional rather than an actual bug.";

    return response;

}


function askMentor(question) {

    const input = document.getElementById(
        "mentor-input"
    );

    const query = (
        question || input.value
    ).trim();

    if (!query) return;

    if (query.length > 2000) {

        showPopup(

            "Question Too Long",

            "Please ask a shorter programming question."

        );

        return;

    }

    input.value = "";

    addMentorMessage("user", query);

    const lower = query.toLowerCase();

    let response;

    if (

        lower.includes("my mistakes") ||

        lower.includes("frequent mistakes")

    ) {

        response = mentorMistakeAdvice();

    } else if (

        lower.includes("learning plan") ||

        lower.includes("recommend") ||

        lower.includes("weak topics") ||

        lower.includes("what should i learn")

    ) {

        response = mentorLearningAdvice();

    } else if (

        lower === "another example" ||

        lower === "give me an example"

    ) {

        response = activeMentorConcept

            ? activeMentorConcept.example +

              "\n\n" +

              activeMentorConcept.tip

            : "Select a concept first.";

    } else {

        const concept = findMentorConcept(query);

        response = concept

            ? explainMentorConcept(concept)

            : (

                "I don't have a matching explanation for that question yet.\n\n" +

                "Try asking about recursion, lists, aliasing, loops, dictionaries, exceptions, OOP or time complexity.\n\n" +

                "For code-specific mistakes, use Bug Detective."

            );

    }

    addMentorMessage("mentor", response);

}


function mentorQuickQuestion(question) {

    askMentor(question);

}


function mentorPractice() {

    if (!activeMentorConcept) {

        recommendArenaFromMentor();

        return;

    }

    const related = arenaQuestions.filter(

        q =>

            q.topic === activeMentorConcept.topic &&

            !progress.solved.includes(q.id)

    );

    if (!related.length) {

        showPopup(

            "Practice",

            "No unsolved challenges are available for this topic."

        );

        return;

    }

    related.sort((a, b) => a.xp - b.xp);

    launchLearningChallenge(related[0].id);

}


function recommendArenaFromMentor() {

    const recommendations =
        getLearningRecommendations();

    if (!recommendations.length) {

        showPopup(

            "Practice",

            "All available challenges are completed."

        );

        return;

    }

    launchLearningChallenge(
        recommendations[0].question.id
    );

}


function clearMentorChat() {

    mentorMessages = [];

    activeMentorConcept = null;

    addMentorMessage(

        "mentor",

        "Welcome to BugQuest Mentor! Select a concept or ask a supported programming question."

    );

}


function openMentor() {

    content.innerHTML = `

        <div class="hero">

            <small>YOUR PROGRAMMING GUIDE</small>

            <h1>🧠 Smart Mentor</h1>

            <p>
                Understand concepts, investigate mistakes
                and discover what to practise next.
            </p>

            <small>
                Rule-based programming assistant
            </small>

        </div>

        <div class="mentor-layout">

            <div class="mentor-chat">

                <div class="mentor-toolbar">

                    <strong>
                        ✨ Mentor Workspace
                    </strong>

                    <button onclick="clearMentorChat()">
                        Clear Chat
                    </button>

                </div>

                <div id="mentor-messages">
                </div>

                <form id="mentor-form"
                      class="mentor-input-area">

                    <input
                        id="mentor-input"
                        placeholder="Ask about a Python concept..."
                        autocomplete="off"
                        maxlength="2000"
                    >

                    <button type="submit">
                        Send ➤
                    </button>

                </form>

                <div class="visual-controls">

                    <button onclick="mentorPractice()">
                        ⚔️ Practise This Concept
                    </button>

                    <button onclick="openPage('Code Studio')">
                        💻 Open Code Studio
                    </button>

                </div>

            </div>

            <div class="card mentor-library">

                <h2>📚 Concept Library</h2>

                <div id="mentor-concepts">
                </div>

                <h2>🎯 Personalized Guidance</h2>

                <button onclick="mentorQuickQuestion(
                    'Show my mistakes'
                )">
                    🔍 Analyse My Mistakes
                </button>

                <button onclick="mentorQuickQuestion(
                    'Create my learning plan'
                )">
                    📈 My Learning Plan
                </button>

                <button onclick="recommendArenaFromMentor()">
                    ⚔️ Recommend a Challenge
                </button>

            </div>

        </div>

    `;

    const library = document.getElementById(
        "mentor-concepts"
    );

    mentorConcepts.forEach(concept => {

        const button = mentorNode(

            "button",

            concept.name,

            "mentor-concept-button"

        );

        button.onclick = () => {

            addMentorMessage(

                "user",

                "Explain " + concept.name

            );

            addMentorMessage(

                "mentor",

                explainMentorConcept(concept)

            );

        };

        library.appendChild(button);

    });

    document.getElementById(
        "mentor-form"
    ).onsubmit = event => {

        event.preventDefault();

        askMentor();

    };

    if (!mentorMessages.length) {

        clearMentorChat();

    } else {

        renderMentorMessages();

    }

}


// Integrate Mentor into existing navigation

const previousMentorOpenPage = openPage;

openPage = function (name) {

    previousMentorOpenPage(name);

    if (

        name === "AI Mentor" ||

        name === "Smart Mentor"

    ) {

        openMentor();

    }

};


// Rename the navigation label

document.querySelectorAll(
    "#navigation button"
).forEach(button => {

    if (button.textContent.includes("AI Mentor")) {

        button.textContent = "🧠 Smart Mentor";

        button.onclick = () =>
            openPage("Smart Mentor");

    }

});
