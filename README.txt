AIPC Assessment 5 Checklist - GitHub Pages
-----------------------------------------

Files:
- index.html : main page
- style.css  : styles (blue professional theme)
- script.js  : logic (localStorage, toasts, confetti, speech)

How to deploy on GitHub Pages (quick):
1. Create a new repository on GitHub named e.g. `aipc-checklist`.
2. Upload the contents of this ZIP to the repo root (index.html, style.css, script.js).
3. Commit changes to the main branch.
4. In repo Settings -> Pages, set the source to main branch (root) and save.
5. After 1-2 minutes your site will be available at:
   https://yourusername.github.io/aipc-checklist/

Notes:
- The app uses the browser's SpeechSynthesis API for voice; users' available voices may vary by device/browser.
- Progress is saved to localStorage under key: aipc-checklist-v1
