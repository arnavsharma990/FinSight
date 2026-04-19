# 📊 FinSight - Balance Sheet Analyzer

<div align="center">

![FinSight Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

**AI-Powered Financial Analysis Tool**

Analyze balance sheets and P&L statements using AI to extract standardized ratios and projections.

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://gen-lang-client-0766713517.web.app)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.11.0-FFCA28?logo=firebase)](https://firebase.google.com/)

</div>

---

## ✨ Features

- 🤖 **AI-Powered Analysis** - Leverage Google Gemini AI for intelligent financial insights
- 📈 **Balance Sheet Analysis** - Upload and analyze financial statements (Excel/CSV)
- 📊 **Visual Analytics** - Interactive charts and graphs using Recharts
- 🔍 **GST Search** - Search and verify GST numbers (Indian businesses)
- 🗺️ **Map Viewer** - Visualize business locations
- 👤 **User Authentication** - Secure login with Google OAuth via Firebase
- 💾 **Data Persistence** - Save and retrieve analysis history with Firestore
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🌓 **Theme Support** - Light/Dark mode toggle
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase account
- Google Gemini API key

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/Abhishek-2808/FinSight.git
cd FinSight
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**

Create a `.env.local` file in the root directory:

```env
# Required: Get from https://aistudio.google.com/app/apikey
GEMINI_API_KEY="your_gemini_api_key_here"

# App URL
APP_URL="http://localhost:3000"

# Optional: For GST Search feature
# Get from https://rapidapi.com/
VITE_RAPIDAPI_KEY=""
```

4. **Configure Firebase:**

Copy the example Firebase config and add your credentials:

```bash
cp firebase-applet-config.example.json firebase-applet-config.json
```

Then edit `firebase-applet-config.json` with your Firebase project credentials:

```json
{
  "projectId": "your-project-id",
  "appId": "your-app-id",
  "apiKey": "your-firebase-api-key",
  "authDomain": "your-project-id.firebaseapp.com",
  "firestoreDatabaseId": "your-firestore-database-id",
  "storageBucket": "your-project-id.firebasestorage.app",
  "messagingSenderId": "your-messaging-sender-id",
  "measurementId": ""
}
```

5. **Run the development server:**
```bash
npm run dev
```

6. **Open your browser:**
Navigate to `http://localhost:3000`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **TypeScript** | Type Safety |
| **Vite** | Build Tool |
| **Tailwind CSS** | Styling |
| **Firebase** | Authentication & Database |
| **Google Gemini AI** | AI Analysis |
| **Recharts** | Data Visualization |
| **Lucide React** | Icons |
| **Motion** | Animations |
| **XLSX** | Excel File Processing |

---

## 📁 Project Structure

```
FinSight/
├── src/
│   ├── components/
│   │   ├── Analyzer.tsx          # Main analysis component
│   │   ├── AuthModal.tsx         # Authentication modal
│   │   ├── GstSearch.tsx         # GST search functionality
│   │   ├── LandingPage.tsx       # Home page
│   │   ├── MapViewer.tsx         # Map visualization
│   │   ├── Navbar.tsx            # Navigation bar
│   │   ├── Profile.tsx           # User profile
│   │   └── ThemeProvider.tsx     # Theme management
│   ├── contexts/
│   │   └── AuthContext.tsx       # Authentication context
│   ├── lib/
│   │   ├── firestore-error.ts    # Error handling
│   │   └── utils.ts              # Utility functions
│   ├── App.tsx                   # Main app component
│   ├── firebase.ts               # Firebase configuration
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── firebase.json                 # Firebase config
├── firestore.rules              # Firestore security rules
├── vite.config.ts               # Vite configuration
└── package.json                 # Dependencies

```

---

## 🔑 API Keys Setup

### 1. Google Gemini API Key (Required)

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key"
4. Copy the key and add it to `.env.local`

### 2. RapidAPI Key (Optional - for GST Search)

1. Sign up at [RapidAPI](https://rapidapi.com/)
2. Search for "Indian GST API"
3. Subscribe to a free plan
4. Copy your API key and add it to `.env.local`

### 3. Firebase (Already Configured)

Firebase is pre-configured in this project. To use your own Firebase project:

1. Create a project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Google provider)
3. Create a Firestore database
4. Copy `firebase-applet-config.example.json` to `firebase-applet-config.json`
5. Update `firebase-applet-config.json` with your Firebase credentials
6. Update `.firebaserc` with your project ID

---

## 🚢 Deployment

### Deploy to Render (Recommended)

```bash
# Push your code to GitHub
git push

# Follow the guide in RENDER_DEPLOYMENT.md
```

See [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md) for detailed instructions.

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy
npm run deploy
```

Your site will be live at: `https://your-project.web.app`

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel-specific instructions.

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

---

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run TypeScript type checking |
| `npm run deploy` | Build and deploy to Firebase |
| `npm run clean` | Clean build directory |

---

## 🔒 Security

- Environment variables are excluded from version control
- Firebase configuration files are excluded from git (use example files)
- Firebase security rules are configured in `firestore.rules`
- Authentication is handled securely via Firebase Auth
- API keys are never exposed to the client (except Vite-prefixed ones)

**Important:** Never commit `firebase-applet-config.json` or `.env.local` files to version control.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Abhishek**

- GitHub: [@Abhishek-2808](https://github.com/Abhishek-2808)
- Project Link: [https://github.com/Abhishek-2808/FinSight](https://github.com/Abhishek-2808/FinSight)

---

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) for AI capabilities
- [Firebase](https://firebase.google.com/) for backend services
- [Vite](https://vitejs.dev/) for blazing fast builds
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Recharts](https://recharts.org/) for data visualization

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ by Abhishek

</div>
