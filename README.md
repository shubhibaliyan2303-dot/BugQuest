# ⚡ BugQuest

### Break it. Fix it. Master it.

BugQuest is an interactive Python learning platform designed to help students understand programming mistakes through code analysis, execution visualization, gamified challenges and personalized learning guidance.

## 🎯 Problem Statement

Students often learn how to write code but struggle to understand why their programs behave unexpectedly.

Traditional coding platforms primarily focus on whether a solution is correct or incorrect.

BugQuest aims to bridge this gap by helping students explore the reasoning behind programming mistakes and understand concepts through interactive learning.

## ✨ Key Features

### 💻 Code Studio

- Interactive Python code editor
- Syntax highlighting
- Automatic indentation
- Code autosaving
- Editor theme switching
- Integration with code analysis and visualization

### 🔍 Bug Detective

- AST-based static code analysis
- Detection of common Python programming mistakes
- Error, warning and suggestion classification
- Contextual hints and explanations
- Suggested corrections
- Investigation history

### 🧬 Visual Debugger

- Step-by-step Python execution
- Variable tracking
- Graphical memory reference visualization
- Shared collection reference detection
- Function call stack visualization
- Execution playback controls
- Output tracking
- Guided programming lessons

### ⚔️ Battle Arena

- 30 programming challenges
- Multiple difficulty levels
- Eight challenge modes
- Executable Python challenges
- Automated test case evaluation
- Progressive hints
- Experience points and level progression

Challenge modes include:

1. Predict the Output
2. Bug Hunt
3. Fix the Code
4. Code from Scratch
5. Missing Code
6. Code Reconstruction
7. Optimization Lab
8. Boss Battles

### 🌌 Skill Universe

- Topic-wise performance tracking
- Practice accuracy analysis
- Recurring mistake identification
- Personalized challenge recommendations
- Achievement system
- Downloadable learning reports

### 🧠 Smart Mentor

- Interactive programming assistant
- Library of 12 programming concepts
- Python examples and explanations
- Personalized learning guidance
- Related challenge recommendations

The current mentor uses rule-based concept matching rather than a generative AI model.

## 🛠️ Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Monaco Editor

### Backend

- Python
- FastAPI
- Uvicorn
- Python Abstract Syntax Tree (AST)

### Execution Engine

- Pyodide
- WebAssembly
- JavaScript Web Workers
- Python execution tracing

### Storage

- Browser Local Storage

## 🏗️ System Architecture

User Interface
    |
    |-- Code Studio
    |       |
    |       |-- FastAPI
    |       |       |
    |       |       |-- AST Analysis Engine
    |       |
    |       |-- Python Execution Worker
    |               |
    |               |-- Execution Trace
    |               |-- Memory Visualization
    |
    |-- Battle Arena
    |       |
    |       |-- Python Judge Worker
    |       |-- Test Case Evaluation
    |
    |-- Skill Universe
    |       |
    |       |-- Learning History
    |       |-- Recommendation Engine
    |
    |-- Smart Mentor
    |
    |-- Browser Local Storage

## 🚀 Installation

### Prerequisites

- Python 3.10 or newer
- Modern web browser
- Internet connection for CDN dependencies

### Install dependencies

From the main project folder:

```bash
python -m pip install -r requirements.txt
```

### Start the application

```bash
python -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8080
```

Open the following address in your browser:

http://127.0.0.1:8080

Windows users can also start the application using run.bat.

## 📚 Concepts Explored

During the development of BugQuest, I explored:

- Python static code analysis
- Abstract Syntax Trees
- API development
- Frontend and backend integration
- Python execution in browsers
- Web Workers
- Memory references and aliasing
- Automated test case evaluation
- Gamification
- Rule-based recommendation systems
- Learning analytics
- Responsive web design

## ⚠️ Current Limitations

- Static analysis cannot detect every programming error.
- Some detected patterns may be intentional.
- The mentor uses predefined explanations and keyword matching.
- Recommendations are rule-based rather than machine-learning-based.
- Learning progress is stored locally in the browser.
- Test cases are client-side and are not suitable for secure assessments.
- Browser execution is intended for trusted personal code and is not a hardened security sandbox.
- Internet access is required for external editor and execution libraries.

BugQuest is currently a local educational prototype undergoing integration testing.

## 🔮 Future Scope

- Machine-learning-based mistake classification
- Context-aware AI programming mentor
- Secure isolated code execution
- User authentication
- Cloud-based learning profiles
- Support for additional programming languages
- Advanced nested-object visualization
- Adaptive difficulty selection
- Classroom dashboards
- Collaborative coding challenges
- Campus-wide learning integration

## 👩‍💻 Developer

Shubhi Baliyan

B.Tech Computer Science and Engineering
Artificial Intelligence and Machine Learning

Vellore Institute of Technology

This project was developed as a learning initiative
with the assistance of AI tools and online resources.

---

### BugQuest

Every mistake is an opportunity to understand something better.