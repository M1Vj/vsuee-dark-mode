# VSUEE Dark Mode

Dark mode for the Visayas State University E-Learning Environment ([elearning.vsu.edu.ph](https://elearning.vsu.edu.ph/)), built for Moodle 4.5 (`theme_academi`) and VSUEE's custom styles.

Created by **Vj Mabansag** ([@M1Vj](https://github.com/M1Vj)).

## What it themes

- Top navigation bar, secondary tabs, breadcrumbs, course index, and drawers
- Dashboard calendar, mini-calendar, timeline, and My Courses cards
- Course pages, activity headers, completion buttons, and inline black-on-white course descriptions
- Assignments, submission status cells, file upload targets, forums, quizzes, quiz timers, CodeRunner tables, rubrics, and gradebooks
- Login page, frontpage, modals, dropdowns, notifications, messaging drawer, and rich-text editors

## Install

### Option 1: Chrome / Brave / Edge Extension (recommended)

1. Download this repository (click **Code -> Download ZIP** and unzip it, or clone it).
2. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
3. Turn on **Developer mode** in the top right.
4. Click **Load unpacked** and choose the `chrome-extension` folder.
5. Refresh `elearning.vsu.edu.ph`.

### Option 2: Stylus

1. Install the [Stylus](https://chromewebstore.google.com/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne) browser extension.
2. Open Stylus -> **Write new style**, paste the contents of [`vsuee-dark-mode.user.css`](./vsuee-dark-mode.user.css), and click **Save**.

### Option 3: Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Create a new script, paste [`vsuee-dark-mode.user.js`](./vsuee-dark-mode.user.js), and save (`Ctrl+S` / `Cmd+S`).
3. Press `Alt+Shift+D` on any VSUEE page to toggle dark mode on or off.

## Updating

Pull the latest changes (or re-download the ZIP), then click the reload icon on **VSUEE Dark Mode** in `chrome://extensions` and refresh VSUEE.

## License

MIT — see [`LICENSE`](./LICENSE).
