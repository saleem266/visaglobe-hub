@echo off
cd /d D:\website\backend
echo Starting VisaGlobe Backend on http://localhost:8001
.\.venv\Scripts\uvicorn.exe app.main:app --reload --host 127.0.0.1 --port 8001
pause
