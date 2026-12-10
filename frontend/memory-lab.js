const memorySVG = "http://www.w3.org/2000/svg";

let previousMemoryValues = new Map();
let previousMemorySource = null;
let previousMemoryIndex = -1;

function memoryElement(tag, attributes, text) {

    const element = document.createElementNS(
        memorySVG, tag
    );

    Object.entries(attributes).forEach(
        ([key, value]) => {
            element.setAttribute(key, value);
        }
    );

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}


function drawMemoryGraph(step) {

    const panel = document.getElementById(
        "execution-memory"
    );

    if (!panel || !step) return;

    panel.replaceChildren();

    const variables = step.variables || [];

    if (
        previousMemorySource !== executionSteps ||
        executionIndex === 0
    ) {
        previousMemoryValues.clear();
    }

    previousMemorySource = executionSteps;

    const objects = new Map();

    variables.forEach(variable => {

        if (variable.reference == null) return;

        const reference = variable.reference;

        if (!objects.has(reference)) {

            objects.set(reference, {
                value: variable.value,
                type: variable.type,
                names: []
            });

        }

        objects.get(reference).names.push(
            variable.name
        );

    });

    const references = variables.filter(
        v => v.reference != null
    );

    const primitives = variables.filter(
        v => v.reference == null
    );

    if (!references.length) {

        const message = document.createElement("p");

        message.textContent =
            "No tracked collection references at this step.";

        panel.appendChild(message);

    } else {

        const width = 620;

        const height = Math.max(
            160,
            references.length * 62 + 50,
            objects.size * 110 + 50
        );

        const svg = memoryElement("svg", {
            viewBox: `0 0 ${width} ${height}`,
            width: "100%",
            role: "img",
            "aria-label": "Python memory reference graph"
        });

        svg.style.minWidth = "480px";

        const defs = memoryElement("defs", {});

        const marker = memoryElement("marker", {
            id: "memory-arrow",
            markerWidth: 8,
            markerHeight: 8,
            refX: 7,
            refY: 4,
            orient: "auto"
        });

        marker.appendChild(
            memoryElement("path", {
                d: "M0 0 L8 4 L0 8 Z",
                fill: "#a78bfa"
            })
        );

        defs.appendChild(marker);
        svg.appendChild(defs);

        svg.appendChild(
            memoryElement("text", {
                x: 20,
                y: 22,
                fill: "#94a3b8",
                "font-size": 12
            }, "VARIABLES")
        );

        svg.appendChild(
            memoryElement("text", {
                x: 270,
                y: 22,
                fill: "#94a3b8",
                "font-size": 12
            }, "MEMORY OBJECTS")
        );

        const positions = new Map();

        let objectIndex = 0;

        objects.forEach((object, reference) => {

            const y = 40 + objectIndex * 110;

            positions.set(reference, y);

            const changed =
                previousMemoryIndex !== executionIndex &&
                previousMemoryValues.has(reference) &&
                previousMemoryValues.get(reference)
                    !== object.value;

            const color = changed
                ? "#facc15"
                : "#a78bfa";

            svg.appendChild(
                memoryElement("rect", {
                    x: 270,
                    y: y,
                    width: 330,
                    height: 94,
                    rx: 12,
                    fill: changed
                        ? "#49391c"
                        : "#252039",
                    stroke: color,
                    "stroke-width": 1.5
                })
            );

            svg.appendChild(
                memoryElement("text", {
                    x: 284,
                    y: y + 21,
                    fill: color,
                    "font-size": 13
                }, `Object ${objectIndex + 1} • ${object.type}`)
            );

            const value = object.value;

            for (let i = 0; i < 2; i++) {

                const part = value.slice(
                    i * 37,
                    (i + 1) * 37
                );

                if (!part) continue;

                svg.appendChild(
                    memoryElement("text", {
                        x: 284,
                        y: y + 42 + i * 16,
                        fill: "#e9d5ff",
                        "font-size": 12,
                        "font-family": "monospace"
                    }, part + (
                        i === 1 && value.length > 74
                            ? "..."
                            : ""
                    ))
                );

            }

            const description = changed
                ? "Value changed"
                : object.names.length > 1
                    ? "Shared reference"
                    : "Single reference";

            svg.appendChild(
                memoryElement("text", {
                    x: 284,
                    y: y + 82,
                    fill: changed
                        ? "#facc15"
                        : "#86efac",
                    "font-size": 11
                }, description)
            );

            objectIndex++;

        });

        references.forEach((variable, index) => {

            const y = 40 + index * 62;

            const targetY =
                positions.get(variable.reference) + 47;

            svg.appendChild(
                memoryElement("path", {
                    d: `M160 ${y + 22}
                        C210 ${y + 22},
                        210 ${targetY},
                        265 ${targetY}`,
                    fill: "none",
                    stroke: "#a78bfa",
                    "stroke-width": 2,
                    "marker-end": "url(#memory-arrow)"
                })
            );

            svg.appendChild(
                memoryElement("rect", {
                    x: 20,
                    y: y,
                    width: 140,
                    height: 44,
                    rx: 9,
                    fill: "#30264b",
                    stroke: "#a78bfa"
                })
            );

            svg.appendChild(
                memoryElement("text", {
                    x: 90,
                    y: y + 27,
                    fill: "#e9d5ff",
                    "font-size": 14,
                    "font-family": "monospace",
                    "text-anchor": "middle"
                }, variable.name.slice(0, 16))
            );

        });

        const graph = document.createElement("div");

        graph.className = "memory-graph";

        graph.appendChild(svg);

        panel.appendChild(graph);

    }

    objects.forEach(object => {

        if (object.names.length < 2) return;

        const notice = document.createElement("div");

        notice.className = "memory-notice";

        notice.textContent =
            "💡 Shared reference: " +
            object.names.join(", ") +
            " refer to the same object.";

        panel.appendChild(notice);

    });

    if (primitives.length) {

        const heading = document.createElement("h3");

        heading.textContent = "Other Variables";

        panel.appendChild(heading);

        const grid = document.createElement("div");

        grid.className = "memory-value-grid";

        primitives.forEach(variable => {

            const card = document.createElement("div");

            card.className = "memory-value-card";

            const name = document.createElement("strong");

            name.textContent = variable.name;

            const value = document.createElement("p");

            value.textContent = variable.value;

            const type = document.createElement("small");

            type.textContent = variable.type;

            card.append(name, value, type);

            grid.appendChild(card);

        });

        panel.appendChild(grid);

    }

    previousMemoryValues = new Map(
        [...objects.entries()].map(
            ([reference, object]) => [
                reference,
                object.value
            ]
        )
    );

    previousMemoryIndex = executionIndex;

}


function drawStackGraph(step) {

    const panel = document.getElementById(
        "execution-stack"
    );

    if (!panel || !step) return;

    panel.replaceChildren();

    const stack = [...(step.stack || [])].reverse();

    stack.forEach((frame, index) => {

        const card = document.createElement("div");

        card.className = "stack-frame";

        if (index === 0) {
            card.classList.add("current-frame");
        }

        const heading = document.createElement("h3");

        heading.textContent =
            (index === 0 ? "▶ " : "") +
            frame.function;

        const line = document.createElement("small");

        line.textContent = "Line " + frame.line;

        card.append(heading, line);

        (frame.variables || []).forEach(variable => {

            const item = document.createElement("p");

            item.textContent =
                variable.name + " = " + variable.value;

            card.appendChild(item);

        });

        panel.appendChild(card);

        if (index < stack.length - 1) {

            const arrow = document.createElement("div");

            arrow.className = "stack-arrow";

            arrow.textContent = "↓";

            panel.appendChild(arrow);

        }

    });

}


const originalExecutionRenderer =
    renderExecutionStep;

renderExecutionStep = function () {

    originalExecutionRenderer();

    const step = executionSteps[executionIndex];

    if (!step) return;

    drawMemoryGraph(step);

    drawStackGraph(step);

};