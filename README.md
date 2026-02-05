# 🌈 Learning Social Cues - Autism-Friendly Website

A fully functional React-based educational website designed to teach social cues and body language to autistic children. Built with accessibility, clarity, and sensory-friendly design principles.

## ✨ Features

### 🎯 10 Complete Learning Pages

1. **Home Page** - Welcoming interface with navigation tiles and quick accessibility controls
2. **Emotion Recognition** - Interactive emotion cards with audio support and quiz mode
3. **Body Language Basics** - Gesture learning with signal indicators (friendly/caution/neutral)
4. **Eye Contact & Personal Space** - Personal space bubble visuals and eye contact alternatives
5. **Social Situations & Scenarios** - Context-based learning (classroom, playground, library, parties)
6. **Practice & Interactive Games** - Match emotions and gestures with positive feedback, no penalties
7. **Video & Animation Learning** - Short video demonstrations with playback controls
8. **Parent/Teacher Dashboard** - Progress tracking, skills checklist, and teaching resources
9. **Accessibility & Personalization** - Font size, color themes, audio, animation controls
10. **Help & About** - Educational content, FAQs, and parent/teacher tips

### ♿ Accessibility Features

- **Text Size Control** - Choose from small, medium, or large text
- **Color Themes** - Light, dark, and high-contrast modes
- **Audio Support** - Text-to-speech with on/off toggle
- **Animation Control** - Slow, normal, or disable animations
- **Symbol Mode** - Enhanced visual learning with more symbols
- **Keyboard Navigation** - Full keyboard accessibility
- **Settings Persistence** - Preferences saved automatically
- **Reduced Motion Support** - Respects system preferences

### 🎨 Autism-Friendly Design Principles

- **Clarity** - Simple language, clear instructions, one concept per screen
- **Predictability** - Consistent layout, familiar navigation patterns
- **Visual Learning** - Emoji-based learning, color-coded signals, visual cues
- **Low Cognitive Load** - Minimal distractions, calm colors, organized layouts
- **Sensory Friendly** - Audio toggle, animation controls, high contrast mode
- **No Pressure** - No timers, no penalties, positive reinforcement only

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/punithsai18/lab_eval1.git

# Navigate to project directory
cd lab_eval1

# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

The application will be available at `http://localhost:5173`

## 🏗️ Technology Stack

- **React 19** - Modern UI framework
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Context API** - Global state management
- **Web Speech API** - Text-to-speech functionality
- **CSS Variables** - Dynamic theming
- **LocalStorage** - Settings persistence
- **No Node.js Backend** - Pure client-side application

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.jsx          # Navigation component
│   │   └── Navbar.css
│   └── pages/
│       ├── HomePage.jsx         # Landing page
│       ├── EmotionRecognitionPage.jsx
│       ├── BodyLanguagePage.jsx
│       ├── EyeContactPage.jsx
│       ├── SocialSituationsPage.jsx
│       ├── PracticeGamesPage.jsx
│       ├── VideosPage.jsx
│       ├── SettingsPage.jsx
│       ├── DashboardPage.jsx
│       ├── HelpPage.jsx
│       └── [CSS files]
├── contexts/
│   └── AccessibilityContext.jsx # Global accessibility state
├── App.jsx                      # Main app with routing
├── index.css                    # Global styles and theming
└── main.jsx                     # Entry point
```

## 🎮 Key Features by Page

### Emotions Page
- 6 emotions with visual representations
- Audio descriptions
- Interactive quiz mode
- Emoji and face comparisons

### Body Language Page
- 6 common gestures and postures
- Signal indicators (good/caution/neutral)
- Detailed explanations
- Audio support

### Eye Contact & Personal Space
- Visual bubble demonstrations
- Multiple eye contact options
- Distance guidelines
- Respectful alternatives

### Social Situations
- 4 real-life scenarios
- Contextual body language cues
- Social stories format
- What to do guidance

### Practice Games
- Match emotions game
- Gesture identification
- Immediate positive feedback
- No time pressure or penalties

### Settings Page
- 5 customization categories
- Persistent preferences
- User-friendly controls
- Tips and guidance

### Dashboard (Parent/Teacher)
- Progress tracking
- Skills checklist
- Teaching resources
- Observation notes

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔒 Privacy

- All data stored locally in browser
- No external data collection
- No account required for basic use
- Privacy-first design

## 📝 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- Designed with autism-friendly UX principles
- Built to support neurodiversity
- Focused on inclusive education

---

Made with ❤️ for inclusive education
