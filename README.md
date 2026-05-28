# TakaTracker - Expense Tracker PWA

**TakaTracker** is a high-fidelity, polished, full-featured **Expense Tracker Progressive Web App (PWA)** designed to support tracking everyday savings, incomes, and expenditures. It is optimized to feel like a native Android app and supports offline availability out of the box with zero load latency.

---

## 👤 Credits & Creator Info
- **Name:** Md. Tanim Iqbal
- **Email:** [tamimjobs01@gmail.com](mailto:tamimjobs01@gmail.com)
  
*Showcased inside the dedicated **Profile & About** section of the active application viewport.*

---

## 📁 Key Capabilities & Core Features

1. **Dual Language Toggle Mode**: Seamless instant UI translation between **English (EN)** and **Bengali (Bangla - BN)**.
2. **Standard Bangladeshi Currency**: Uses **৳ (Bangladeshi Taka)** formatting naturally throughout for inputs, grids, total logs, and charts.
3. **Advanced Budget and Target Tracker**: Built-in monthly and weekly budgeting threshold trackers. Visual indicators change from soft green to neon pulsing warning red when budgets are nearly (>=80%) or fully exceeded.
4. **Custom Beautiful Calendar Date Picker**: Custom-built interactive modal date-grid picker mimicking sleek Android user controls, replacing default browser input date wheels. Included quick selectors for **Today (আজ)** and **Yesterday (গতকাল)**.
5. **Interactive Category breakdown donut chart**: Uses **Chart.js** via CDN connected to reactive storage state changes to display category-specific expenditure breakdowns.
6. **Built-in Keypad Calculator with Log History**: A functional calculator view where you can compute equations, record operations, and click past logs to ask to reload them into the display.
7. **Offline Portable JSON Backups**: Import/Export complete dataset backups. When importing files from another phone, TakaTracker safely prompts whether you want to **Merge (যুক্ত করুন)** or **Replace (প্রতিস্থাপন করুন)** data, checking for duplicate conflicts offline.
8. **100% Offline Capability**: Runs offline with zero cloud server requirements. Works using pre-registered service-worker caching with storage safely retained inside `localStorage` sandbox namespaces.
9. **Full Responsive PWA Experience**: Installed directly on Android or iOS homescreens. Inspired by modern Spotify, Instagram, and WhatsApp dark grids.

---

## 🚀 How to Host on GitHub Pages

Because **TakaTracker** is written using premium vanilla script, clean HTML structure, and standard CDNs, hosting it on **GitHub Pages** requires **zero build compilation setups**. It is immediately deployable on static GitHub hosting!

### Step 1: Create a GitHub Repository
1. Navigate to [GitHub](https://github.com) and click **New repository**.
2. Name your repository (e.g., `takatracker`).
3. Make the repository **Public** (required for free GitHub Pages hosting).
4. Do not initialize with a README if you are pushing existing files, or let GitHub create one.

### Step 2: Upload Files
Upload or push these five essential files to the **root** of your repository branch (usually `main`):
- `index.html` (The primary application)
- `manifest.json` (Web App Manifest specifications)
- `service-worker.js` (Offline caching asset logic thread)
- `logo.svg` (Premium app icon vector asset with taka styling)
- `README.md` (This document)

### Step 3: Activate GitHub Pages
1. Go to your repository settings tap on GitHub: **Settings** -> **Pages** (in the sidebar submenu).
2. Under **Build and deployment -> Source**, select **Deploy from a branch**.
3. Under **Branch**, select `main` (or the branch where you put the files), set the folder path to `/ (root)`, and click **Save**.
4. GitHub will run a quick background deployment action. After 1-2 minutes, refresh the page.
5. You will see a live server link (e.g., `https://yourusername.github.io/takatracker/`).

### Step 4: Install as an App on Android or iOS
1. Open your live GitHub Pages link on **Google Chrome** on your mobile phone.
2. A prompt at the bottom or inside the profile menu will offer to **Add to Home Screen** / **Install**.
3. Confirm, and **TakaTracker** is pinned directly into your launcher app drawer ready to operate 100% offline!

---

## 🔧 Technical details
- Styled fully on **Tailwind CSS**.
- Icons processed cleanly using **Lucide Icons** rendering.
- Charts modeled on lightweight **Chart.js** CDN widgets.
