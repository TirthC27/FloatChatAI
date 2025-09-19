# 🌊 Floatchat AI

A modern, interactive ocean data analysis platform that allows users to explore ARGO float data through natural language conversations.

## ✨ Features

### 🎨 **Beautiful UI/UX**
- **Modern Design**: Clean, glass morphism interface with blue ocean theme
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion powered animations throughout
- **Typewriter Effects**: Engaging typewriter animations for AI responses

### 🔐 **Authentication System**
- **Login/Register**: Secure user authentication with validation
- **Demo Mode**: Try the platform without creating an account
- **Local Storage**: User data stored securely in browser
- **Form Validation**: Real-time validation with error handling

### 💬 **AI Chat Interface**
- **LLM-Style Chat**: Full-screen chat interface like ChatGPT/Claude
- **Typewriter Animation**: AI responses type out character by character
- **Message History**: Persistent conversation history
- **Typing Indicators**: Visual feedback when AI is responding

### 📊 **Ocean Data Visualization**
- **Real-time Graphs**: Interactive salinity and temperature profiles
- **ARGO Float Data**: Live ocean parameter monitoring
- **Sidebar Integration**: Dedicated graphs panel with toggle
- **Data Statistics**: Current values and ranges for ocean parameters

### 🎭 **Advanced Animations**
- **Shiny Border Effects**: Hover animations on form cards
- **Card Transitions**: Smooth fade in/out animations
- **Glass Morphism**: Beautiful translucent design elements
- **Micro-interactions**: Subtle hover and focus effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/floatchat-ai.git
   cd floatchat-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: CSS3 with modern features (Grid, Flexbox, Glass Morphism)
- **Animations**: Framer Motion
- **Routing**: React Router
- **Icons**: Custom SVG icons
- **State Management**: React Hooks (useState, useEffect)

## 📁 Project Structure

```
src/
├── components/
│   ├── AuthPage.jsx          # Authentication page with typewriter
│   ├── Dashboard.jsx         # Main chat interface
│   └── LandingPage.jsx       # Landing page
├── styles/
│   ├── styles.css           # Main application styles
│   └── auth.css             # Auth page specific styles
├── App.jsx                  # Main application component
└── main.jsx                 # Application entry point
```

## 🎯 Key Components

### AuthPage
- **Typewriter Animation**: Rotating ocean data information
- **Form Validation**: Real-time email and password validation
- **Shiny Effects**: Hover animations on form elements
- **Responsive Design**: Mobile-first approach

### Dashboard
- **Chat Interface**: Full-screen LLM-style chat
- **Sidebar Navigation**: Conversation history and new chat
- **Graphs Panel**: Ocean parameter visualizations
- **Message System**: User and AI message handling

## 🎨 Design Features

- **Color Scheme**: Ocean-inspired blue gradients
- **Typography**: Modern, readable font stack
- **Spacing**: Consistent padding and margins
- **Shadows**: Layered shadow system for depth
- **Borders**: Subtle borders with gradient effects

## 📱 Responsive Design

- **Mobile**: Optimized for touch interactions
- **Tablet**: Balanced layout for medium screens
- **Desktop**: Full-featured experience
- **Breakpoints**: 480px, 768px, 1024px

## 🔧 Customization

### Colors
Update CSS variables in `styles.css`:
```css
:root {
  --primary: #2b77ff;
  --primary-600: #1e5ce6;
  --text: #1a1a1a;
  --muted: #6b7280;
  --accent: #e5e7eb;
}
```

### Animations
Modify animation durations in component files:
```jsx
transition={{ duration: 0.5, ease: "easeInOut" }}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Manual Deployment
1. Build: `npm run build`
2. Upload `dist` folder to your hosting provider

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ARGO Program**: For providing ocean data
- **Framer Motion**: For smooth animations
- **React Community**: For excellent documentation
- **Ocean Research**: For inspiring this project

## 📞 Contact

- **Project Link**: [https://github.com/yourusername/floatchat-ai](https://github.com/yourusername/floatchat-ai)
- **Live Demo**: [https://floatchat-ai.vercel.app](https://floatchat-ai.vercel.app)

---

Made with ❤️ for ocean data exploration