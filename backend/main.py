from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from pathlib import Path
from analyser import analyse_code

app = FastAPI(title="BugQuest API")


class CodeRequest(BaseModel):
    code: str


@app.post("/api/analyse")
def analyse(request: CodeRequest):

    code = request.code

    if not code.strip():
        raise HTTPException(400, "Code cannot be empty")

    if len(code) > 20000:
        raise HTTPException(400, "Code is too long")

    mistakes = analyse_code(code)

    return {
        "lines": len(code.splitlines()),
        "total_issues": len(mistakes),
        "mistakes": mistakes
    }


frontend = Path(__file__).resolve().parent.parent / "frontend"

app.mount(
    "/",
    StaticFiles(directory=frontend, html=True),
    name="frontend"
)