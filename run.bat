@echo off
title BugQuest Server

cd /d "%~dp0"

echo Starting BugQuest...
echo Open http://127.0.0.1:8080

python -m uvicorn main:app --app-dir backend --host 127.0.0.1 --port 8080

pause