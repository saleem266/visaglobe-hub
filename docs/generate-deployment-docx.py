"""Generate VisaGlobe Hub deployment guide as DOCX. Run: python docs/generate-deployment-docx.py"""

from pathlib import Path

try:
    from docx import Document
    from docx.shared import Pt
    from docx.enum.text import WD_ALIGN_PARAGRAPH
except ImportError:
    raise SystemExit("Install: pip install python-docx")

OUT = Path(__file__).resolve().parent / "VisaGlobe-Hub-Online-Deploy-Guide.docx"


def add_heading(doc, text, level=1):
    doc.add_heading(text, level=level)


def add_para(doc, text, bold=False):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(11)


def add_bullets(doc, items):
    for item in items:
        doc.add_paragraph(item, style="List Bullet")


def main():
    doc = Document()
    title = doc.add_heading("VisaGlobe Hub — Online Deploy Guide", 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    add_para(
        doc,
        "Client ko test link dena + approve ke baad publish karna (Vercel + Railway)",
    )
    add_para(doc, "Project folder: D:\\website")
    doc.add_paragraph()

    add_heading(doc, "1. Summary (Urdu)", 1)
    add_bullets(
        doc,
        [
            "VisaGlobe website hai — single EXE zaroori nahi.",
            "Client ko sirf link bhejte hain: https://aapka-project.vercel.app",
            "Backend API Railway par, Frontend Vercel par host hota hai.",
            "Free tier se demo/test possible hai; approve ke baad custom domain lagate hain.",
        ],
    )

    add_heading(doc, "2. What You Need Before Starting", 1)
    add_bullets(
        doc,
        [
            "GitHub account (free): https://github.com",
            "Vercel account (free): https://vercel.com — Sign up with GitHub",
            "Railway account (free trial / credits): https://railway.app — Sign up with GitHub",
            "Project code on GitHub (steps in Section 4)",
            "Email for client: demo link + login not required for public demo",
        ],
    )

    add_heading(doc, "3. Architecture", 1)
    add_para(doc, "Browser → Vercel (Next.js website) → Railway (FastAPI + database)")
    add_bullets(
        doc,
        [
            "Frontend URL example: https://visaglobe-hub.vercel.app",
            "Backend URL example: https://visaglobe-api.up.railway.app",
            "Frontend env: NEXT_PUBLIC_API_URL = backend URL + /api",
            "Backend env: CORS_ORIGINS must include your Vercel URL",
        ],
    )

    add_heading(doc, "4. Step A — Upload Code to GitHub", 1)
    add_para(doc, "PowerShell (one time):", bold=True)
    steps_github = """
cd D:\\website
git init
git add .
git commit -m "VisaGlobe Hub initial deploy"
"""
    doc.add_paragraph(steps_github, style="No Spacing")
    add_bullets(
        doc,
        [
            "GitHub.com → New repository → name: visaglobe-hub → Create (empty, no README)",
            "Copy repository URL, then run:",
            "git remote add origin https://github.com/YOUR_USERNAME/visaglobe-hub.git",
            "git branch -M main",
            "git push -u origin main",
        ],
    )

    add_heading(doc, "5. Step B — Deploy Backend on Railway", 1)
    add_bullets(
        doc,
        [
            "Login: https://railway.app",
            "New Project → Deploy from GitHub repo → select visaglobe-hub",
            "Settings → Root Directory → set: backend",
            "Settings → Start Command (if asked): uvicorn app.main:app --host 0.0.0.0 --port $PORT",
            "Variables tab → Add:",
            "  DATABASE_URL = sqlite+aiosqlite:///./visaglobe.db",
            "  API_PREFIX = /api",
            "  CORS_ORIGINS = [\"https://YOUR-PROJECT.vercel.app\"]  (update after Vercel deploy)",
            "Deploy → wait until Active",
            "Settings → Networking → Generate Domain",
            "Copy public URL e.g. https://visaglobe-api-production.up.railway.app",
            "Test in browser: YOUR_RAILWAY_URL/health → should show {\"status\":\"ok\"}",
            "Test: YOUR_RAILWAY_URL/api/countries → should list countries",
        ],
    )

    add_heading(doc, "6. Step C — Deploy Frontend on Vercel", 1)
    add_bullets(
        doc,
        [
            "Login: https://vercel.com",
            "Add New → Project → Import visaglobe-hub from GitHub",
            "Root Directory → Edit → select: frontend",
            "Framework Preset: Next.js (auto)",
            "Environment Variables → Add:",
            "  NEXT_PUBLIC_API_URL = https://YOUR-RAILWAY-DOMAIN.up.railway.app/api",
            "  BACKEND_URL = https://YOUR-RAILWAY-DOMAIN.up.railway.app",
            "Deploy → wait 2–5 minutes",
            "Copy URL: https://visaglobe-hub.vercel.app",
        ],
    )

    add_heading(doc, "7. Step D — Connect Frontend + Backend (Important)", 1)
    add_bullets(
        doc,
        [
            "Railway → Variables → update CORS_ORIGINS with exact Vercel URL:",
            '  ["https://visaglobe-hub.vercel.app"]',
            "Railway redeploys automatically after variable change",
            "Vercel → Settings → Environment Variables → verify NEXT_PUBLIC_API_URL",
            "Vercel → Deployments → Redeploy (if you changed env after first deploy)",
            "Open Vercel URL → search Germany → should work",
        ],
    )

    add_heading(doc, "8. Give Link to Client (Testing Phase)", 1)
    add_bullets(
        doc,
        [
            "Send client email/WhatsApp message with:",
            "  Demo link: https://YOUR-PROJECT.vercel.app",
            "  Note: For guidance only; verify visa rules on official government sites",
            "Optional: /countries and /country/pakistan sample links",
            "No EXE install needed — works on phone and PC browser",
        ],
    )

    add_heading(doc, "9. After Client Approves — Publish (Production)", 1)
    add_bullets(
        doc,
        [
            "Buy domain (Namecheap, GoDaddy, etc.) e.g. visaglobehub.com",
            "Vercel → Project → Settings → Domains → Add domain",
            "Follow DNS instructions (A/CNAME records)",
            "Railway → upgrade plan if needed; add PostgreSQL for permanent data",
            "Update DATABASE_URL to PostgreSQL connection string",
            "Update CORS_ORIGINS with production domain",
            "Enable HTTPS (automatic on Vercel)",
            "Optional: Google Analytics, contact form, privacy policy page",
        ],
    )

    add_heading(doc, "10. Troubleshooting", 1)
    add_bullets(
        doc,
        [
            "Search shows no countries → CORS wrong: add Vercel URL to Railway CORS_ORIGINS",
            "Blank countries on home → NEXT_PUBLIC_API_URL wrong on Vercel",
            "502 on Railway → check Deploy logs; ensure Root Directory = backend",
            "Build fail on Vercel → run npm run build locally first",
            "Local test still works: start-backend.bat + start-frontend.bat",
        ],
    )

    add_heading(doc, "11. Cost Estimate (Approximate)", 1)
    add_bullets(
        doc,
        [
            "GitHub: Free",
            "Vercel hobby: Free for demo",
            "Railway: Free trial / ~$5/month small usage",
            "Custom domain: ~$10–15/year",
        ],
    )

    add_heading(doc, "12. Checklist", 1)
    checklist = [
        "[ ] Code pushed to GitHub",
        "[ ] Railway backend live + /health OK",
        "[ ] Vercel frontend live",
        "[ ] CORS_ORIGINS includes Vercel URL",
        "[ ] NEXT_PUBLIC_API_URL points to Railway /api",
        "[ ] Search works on live site",
        "[ ] Client received demo link",
        "[ ] (Later) Custom domain + PostgreSQL",
    ]
    for item in checklist:
        doc.add_paragraph(item)

    add_heading(doc, "13. Support Files in Project", 1)
    add_bullets(
        doc,
        [
            "backend/Procfile — Railway start command",
            "backend/railway.toml — Railway config",
            "frontend/vercel.json — Vercel config",
            "backend/.env.production.example",
            "frontend/.env.production.example",
            "START-HERE.txt — local run guide",
        ],
    )

    doc.add_paragraph()
    add_para(doc, "Document generated for VisaGlobe Hub — D:\\website", bold=True)

    doc.save(OUT)
    print(f"Created: {OUT}")


if __name__ == "__main__":
    main()
