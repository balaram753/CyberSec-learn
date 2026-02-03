# 🛡️ CyberSec Academy - Cybersecurity Learning Platform

A modern, interactive cybersecurity learning platform built with React, TypeScript, Firebase, and Framer Motion. Master ethical hacking, penetration testing, and security best practices through hands-on labs and structured courses.

![CyberSec Academy](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-12.8.0-FFCA28?style=for-the-badge&logo=firebase)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 🎓 Comprehensive Learning Modules
- **Network Security Fundamentals** - Master core networking and security concepts
- **Web Application Security** - Learn OWASP Top 10 and web vulnerabilities
- **Cryptography Essentials** - Understand encryption and secure communication
- **Penetration Testing** - Ethical hacking methodologies and tools
- **Incident Response** - Handle security incidents effectively
- **Cloud Security** - Secure cloud infrastructure and services

### 🧪 Hands-On Labs
- 50+ interactive security labs
- Real-world scenarios and challenges
- Safe, isolated practice environments
- Difficulty levels: Beginner to Advanced

### 📚 Rich Learning Resources
- Curated guides and documentation
- Video tutorials
- Tool references and cheat sheets
- Community-driven content

### 📊 Progress Tracking
- Real-time progress monitoring
- Achievement system
- Module completion tracking
- Firebase-synced progress (cloud storage)

### 🔐 Firebase Authentication
- Google Sign-In integration
- Secure user authentication
- Cloud-synced user data
- Persistent progress across devices

### 🎨 Modern UI/UX
- Stunning glassmorphism design
- Smooth Framer Motion animations
- Responsive layout (mobile-first)
- Dark theme with cybersecurity aesthetics
- Interactive floating elements

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Firebase account (free tier works)

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd C:\Users\balar\Desktop\IoT\cybersecurity-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase** (See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md))
   - Create a Firebase project
   - Enable Google Authentication
   - Set up Firestore Database
   - Update `src/firebase/config.ts` with your credentials

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
cybersecurity-platform/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.tsx      # Navigation bar with auth
│   │   ├── Hero.tsx        # Landing hero section
│   │   ├── LearningPath.tsx # Course modules grid
│   │   ├── CourseViewer.tsx # Course content viewer
│   │   ├── Labs.tsx        # Hands-on labs section
│   │   ├── Resources.tsx   # Learning resources
│   │   └── Progress.tsx    # Progress tracking
│   ├── contexts/
│   │   └── AuthContext.tsx # Firebase auth context
│   ├── data/
│   │   └── coursesData.ts  # Course content & data
│   ├── firebase/
│   │   └── config.ts       # Firebase configuration
│   ├── App.tsx             # Main app component
│   ├── App.css             # App-specific styles
│   ├── index.css           # Global design system
│   └── main.tsx            # App entry point
├── FIREBASE_SETUP.md       # Firebase setup guide
├── package.json
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary**: `hsl(210, 100%, 56%)` - Cyber Blue
- **Secondary**: `hsl(280, 100%, 65%)` - Purple
- **Accent**: `hsl(340, 100%, 60%)` - Pink
- **Success**: `hsl(142, 76%, 45%)` - Green
- **Warning**: `hsl(45, 100%, 51%)` - Yellow
- **Danger**: `hsl(0, 84%, 60%)` - Red

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Monospace**: JetBrains Mono (for code)

### Key Features
- Glassmorphism effects
- Gradient overlays
- Smooth animations (Framer Motion)
- Responsive grid system
- Custom scrollbar styling

## 🔧 Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Firebase** - Authentication & database
  - Firebase Auth (Google Sign-In)
  - Cloud Firestore (user data & progress)
- **Framer Motion** - Animations
- **Lucide React** - Icon library
- **React Markdown** - Markdown rendering

## 📖 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔐 Firebase Setup

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for detailed instructions on:
- Creating a Firebase project
- Enabling Google Authentication
- Setting up Firestore Database
- Configuring security rules
- Environment variables

## 🎯 Learning Modules

### 1. Network Security Fundamentals (Beginner)
- Introduction to Network Security
- TCP/IP Protocol Suite
- Firewalls and Network Segmentation

### 2. Web Application Security (Intermediate)
- OWASP Top 10
- Cross-Site Scripting (XSS)
- SQL Injection
- Authentication & Authorization

### 3. Cryptography Essentials (Intermediate)
- Symmetric vs Asymmetric Encryption
- Hashing Algorithms
- Digital Signatures
- TLS/SSL

### 4. Penetration Testing (Advanced)
- Penetration Testing Methodology
- Reconnaissance & Scanning
- Exploitation Techniques
- Reporting

### 5. Incident Response (Advanced)
- Incident Response Lifecycle
- Detection & Analysis
- Containment & Eradication
- Post-Incident Activities

### 6. Cloud Security (Intermediate)
- Cloud Service Models
- Shared Responsibility Model
- IAM Best Practices
- Cloud Security Tools

## 🧪 Labs Available

- SQL Injection Lab
- Network Scanning Lab
- XSS Exploitation Lab
- Password Cracking Lab
- Wireless Security Lab
- Malware Analysis Lab

## 🎨 UI Components

All components use the design system defined in `index.css`:
- `.glass-card` - Glassmorphism cards
- `.btn` - Button variants (primary, secondary, outline)
- `.badge` - Status badges
- `.section-title` - Gradient section titles
- Responsive grid system

## 🔒 Security Features

- Firebase Authentication
- Secure user data storage
- Progress syncing across devices
- Local storage fallback
- Protected routes (coming soon)

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 768px, 1024px, 1280px
- Touch-friendly interactions
- Optimized for all screen sizes

## 🚧 Future Enhancements

- [ ] Email/Password authentication
- [ ] User profiles and avatars
- [ ] Discussion forums
- [ ] Live coding challenges
- [ ] Certificates upon completion
- [ ] Leaderboards
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Offline mode
- [ ] Mobile app (React Native)

## 🌟 Community

Join our **Telegram Community** for:
- 📚 Exclusive learning resources
- 🔔 Latest cybersecurity updates
- 💬 Connect with fellow learners
- 🎯 Tips and best practices
- 🚀 Early access to new features

**[Join Telegram Channel →](https://t.me/+zepV8PdogQYwODk1)**

## 👨‍💻 Developer

**Developed by [Balaram](https://balaram753-portfolio.netlify.app/)**

Connect with me:
- 🐙 **GitHub**: [github.com/balaram753](https://github.com/balaram753)
- 💼 **LinkedIn**: [linkedin.com/in/chbalaram](https://linkedin.com/in/chbalaram)
- 🌐 **Portfolio**: [balaram753-portfolio.netlify.app](https://balaram753-portfolio.netlify.app/)

This project is built with passion for the cybersecurity community. If you find it helpful, please consider:
- ⭐ Starring the repository
- 📢 Sharing with others
- 🐛 Reporting issues
- 💡 Suggesting improvements

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- OWASP for security resources
- Firebase for backend services
- Framer Motion for animations
- Lucide for beautiful icons

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Contact: support@cybersecacademy.com (example)

---

**Built with ❤️ for cybersecurity enthusiasts**

🛡️ **Stay Secure. Keep Learning.**
