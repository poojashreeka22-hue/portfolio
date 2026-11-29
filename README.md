# ⚡ Poojashree K A — Personal Portfolio & Academic Vault

A modern, responsive, and minimal tech personal portfolio website and academic document repository custom-built for **Poojashree K A** (B.Tech in Quantum Specialization at Alliance University).

Hosted **100% free forever** on **GitHub Pages** or **Vercel** with zero monthly bills or credit card requirements.

---

## 🌟 Key Sections & Features

1. **Hero & About Section**
   - **Name**: Poojashree K A
   - **Headline**: B.Tech Student (Quantum Specialization) at Alliance University | Python Backend & AI/ML Enthusiast
   - **Narrative Bio**: Highlighting passion for resilient Python backend engineering, machine learning models, embedded robotics, and active community involvement including the **Red Hat Performance and Scale Group Meetup in Bangalore**.
   - **Quick Actions**: "View Projects", "Download Resume", and "Contact Me" buttons.
   - **Live Metrics**: 3,000+ pytest test cases, Quantum specialization, and tactile silicone robotics.

2. **Categorized Skills Grid**
   - **Backend & Software**: Python, FastAPI, Pydantic, pytest (3,000+ tests), REST APIs, Git & GitHub, VS Code.
   - **AI, Math & Simulation**: Neural Networks, Machine Learning, LLM Prompt Engineering, MATLAB, Linear Algebra, Multivariable Calculus, Thermodynamics Probability Modeling.
   - **Hardware & Electronics**: Arduino Uno, ESP32, Circuit Prototyping, Tactile Sensors (Velostat & Silicone).

3. **Interactive Projects Showcase**
   - **Modular FastAPI REST API**: Modular Python architecture with strict Pydantic v2 validation and an automated pytest test suite scaled to 3,000 cases.
   - **Artificial Skin & Tactile Robotics**: Microcontroller-driven pressure-sensitive surface built with Platinum-Cure Silicone (Ecoflex) and piezoresistive Velostat sheets.
   - **Context-Aware Smart Dustbin**: Behavioral waste-disposal telemetry with ultrasonic proximity detection and power-optimized sleep cycles.

4. **Document & Certificates Vault (IndexedDB + Free Static PDF Hosting)**
   - **In-Browser Document Preview**: Instant full-fidelity preview modal for PDFs and images with fullscreen and download triggers.
   - **Category Filters**: Instant switching between *All Files*, *Resume*, *Certificates*, and *Academic Reports*.
   - **Client-Side File Upload (IndexedDB)**: Files uploaded in the browser are securely persisted in IndexedDB across reloads.
   - **Free Permanent Static PDF Hosting**: Pre-loaded with verified sample documents in the `/documents/` folder (`Resume_Poojashree_KA.pdf`, `FastAPI_Backend_Architecture_Report.pdf`, `Tactile_Robotics_Research_Whitepaper.pdf`, and `Quantum_Coursework_Alliance_University.pdf`).
   - **Admin Mode (PIN-Protected)**:
     - **Visitor Mode**: Visitors can search, preview, and download all documents.
     - **Admin Mode**: Enter your PIN (Default: `1234`) to unlock drag-and-drop document uploads and file deletion.

5. **Free Contact Form & Socials**
   - **Form Provider**: Pre-wired for **Web3Forms** (or Formspree) with zero server-side maintenance required.
   - **Single Config File (`config.js`)**: Update your GitHub, LinkedIn, Email, Location, and Access Keys in one single file!
   - **Copy-to-Clipboard**: One-click email copy button with toast notifications.

---

## 🚀 Quick Start (Running Locally)

### Option 1: Double-Click (No Setup Needed!)
1. Open this folder in File Explorer.
2. Double-click **`run-website.bat`** (or simply double-click **`index.html`**).
3. The website immediately launches in your default browser (Chrome, Edge, Firefox, Brave)!

### Option 2: Run with Node.js
```bash
npm start
```
Then visit: `http://localhost:8080`

---

## 🌐 Deploy 100% Free Forever

### Deployment Option A: GitHub Pages (Recommended)
1. Log in to [GitHub](https://github.com) and click **New Repository**.
2. Name it `portfolio` (or `username.github.io`). Keep it **Public**.
3. Push or upload all files from this folder (`index.html`, `config.js`, `css/`, `js/`, `documents/`) to the repository:
   ```bash
   git init
   git add .
   git commit -m "Launch Poojashree K A Portfolio & Vault"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
4. On GitHub, go to your repo: **Settings** → **Pages** (in the left sidebar).
5. Under **Build and deployment** > **Branch**, select `main` and root `/` folder, then click **Save**.
6. Within 1 minute, your portfolio will be live at:
   `https://<your-username>.github.io/portfolio`

---

### Deployment Option B: Vercel (Instant 1-Click)
1. Go to [Vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **Add New...** → **Project**.
3. Select your portfolio GitHub repository.
4. Keep the Framework Preset as **Other** (Root directory: `./`).
5. Click **Deploy**.
6. Vercel will provide you with a free custom SSL URL (e.g. `https://poojashree-portfolio.vercel.app`).

---

## 🔑 How to Wire Up Your Free Contact Form (Web3Forms)

1. Go to [https://web3forms.com](https://web3forms.com).
2. Enter your email address where you want to receive messages from visitors.
3. Check your email for your free **Access Key**.
4. Open **`config.js`** in any text editor and replace:
   ```javascript
   web3formsAccessKey: "YOUR_FREE_WEB3FORMS_ACCESS_KEY_HERE",
   ```
   with your actual key, for example:
   ```javascript
   web3formsAccessKey: "a1b2c3d4-e5f6-7890-abcd-1234567890ef",
   ```
5. Save the file! Any visitor message will now be delivered directly to your inbox for free with spam protection.

*(Optional: If you prefer Formspree, set `provider: "formspree"` in `config.js` and paste your Formspree endpoint URL).*

---

## 🔒 Document Vault & Admin Mode

- **Default Admin PIN**: `1234`
- **How to change your PIN**:
  Open `config.js` and edit:
  ```javascript
  admin: {
    pin: "YOUR_CUSTOM_PIN", // e.g., "5678" or "8921"
    sessionStorageKey: "poojashree_admin_authenticated"
  }
  ```
- **How to add permanent static documents**:
  1. Drop your PDF file into the `documents/` folder (e.g., `documents/My_New_Certificate.pdf`).
  2. Open `config.js` and add an entry under `defaultDocuments`:
     ```javascript
     {
       id: "doc-new-cert",
       title: "Advanced Quantum Computing Certificate",
       category: "Certificates",
       fileName: "My_New_Certificate.pdf",
       filePath: "documents/My_New_Certificate.pdf",
       fileType: "application/pdf",
       fileSize: "120 KB",
       date: "Nov 2026",
       tags: ["Quantum", "Alliance University"],
       description: "Certification of completion in Quantum Information Theory.",
       isStatic: true
     }
     ```
  3. Commit and push to GitHub Pages / Vercel. It is now permanently hosted and viewable by anyone in the world!

---

## 📂 Project Structure

```
├── index.html                   # Main responsive website (HTML5 + Tailwind CSS + Lucide Icons)
├── config.js                    # Centralized settings: Social links, Bio, Form keys, PIN, Documents
├── css/
│   └── style.css                # Minimalist tech styling, dark/light theme variables, animations
├── js/
│   ├── app.js                   # Theme toggle, smooth scroll, contact form dispatch, toast system
│   └── vault.js                 # IndexedDB file storage, PDF/image preview modal, Admin PIN lock
├── documents/                   # Permanent static PDF documents
│   ├── Resume_Poojashree_KA.pdf
│   ├── FastAPI_Backend_Architecture_Report.pdf
│   ├── Tactile_Robotics_Research_Whitepaper.pdf
│   └── Quantum_Coursework_Alliance_University.pdf
├── run-website.bat              # Windows 1-click launcher
├── start-server.js              # Lightweight local HTTP server
├── package.json                 # Project descriptor
└── README.md                    # Setup and deployment documentation
```

---

*Custom-built for **Poojashree K A** — B.Tech Student (Quantum Specialization) at Alliance University.*
