# Round 1 Submission Checklist (InteractUp Nexus National Hackathon 2026)

**Deadline:** 12 Dec 2026, 05:37 AM IST

## Required items

- [ ] **Live website** — GitHub Pages: https://ranjithrosan17.github.io/interactup-nexus-redesign/
- [x] **Source code** — public repository: https://github.com/RANJITHROSAN17/interactup-nexus-redesign
- [ ] **Walkthrough video** — record a 2–5 minute demo and upload it to Google Drive or YouTube (unlisted).
- [x] **Project documentation** — `docs/PROJECT_DOCUMENTATION.md` and the Word document.
- [x] **Tools & AI disclosure** — `docs/TOOLS_AND_AI_DISCLOSURE.md` and the Word document.
- [ ] **Final Word document (.docx)** — website/repository links are filled; add participant/team name, video link, Drive folder link, and signature if required.
- [ ] **Google Drive folder** — add the walkthrough video and any supporting materials (screenshots, docs, source ZIP if needed).

## GitHub Pages deployment

The repository includes `.github/workflows/deploy-pages.yml`. It builds the Vite project and publishes `dist/` on pushes to `main`; the workflow also requests GitHub Actions as the Pages source. If repository policy blocks the automatic setting change, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

Check the **Actions** tab until “Deploy GitHub Pages” succeeds.

Live URL: https://ranjithrosan17.github.io/interactup-nexus-redesign/

For an alternate static host, use `npm run build` and publish the `dist/` folder.

## Walkthrough video script (suggested)

1. **Intro (15s):** "This is my redesign of InteractUp for the Nexus National Hackathon — concept: Start small. Go national."
2. **Problem (20s):** Show the original site briefly and mention clutter / unclear audience paths.
3. **Hero + concept (30s):** Explain the new hero, message, and brand direction.
4. **Audience pathways (30s):** Demo the 4-audience selector (Students / Colleges / Companies / Community).
5. **Competitions + Initiatives (40s):** Show live competition cards and the filterable initiatives explorer.
6. **Impact + Live Projects + Partners (40s):** Show animated stats, live projects, college benefits, brand banner.
7. **Gallery + FAQ + CTA (25s):** Show gallery filter, FAQ accordion, final CTA.
8. **Mobile view (20s):** Show responsiveness.
9. **Tech/close (20s):** Mention stack (React, Vite, Tailwind, Framer Motion) and thank InteractUp.

## Before submitting

- Replace `[ADD ...]` placeholders in the Word doc.
- Add your real name/team name.
- Confirm all links are public/accessible.
- Test the live site on mobile and desktop.
- Make sure the GitHub repo is public (or Drive link has access).
