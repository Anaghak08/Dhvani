# ASL to English Translation — Live Research Demo

A cutting-edge, cinematic website showcasing a real-time American Sign Language (ASL) to English translation prototype. Built with MediaPipe hand/face tracking and AI-powered language translation.

## 🎯 Features

### Hero Section
- Full-screen immersive introduction
- Animated mesh grid background with subtle motion
- Eye-catching gradient typography
- **"Hands speak. Faces tell the truth."** — Powerful tagline
- Prominent "Live Demo" CTA button with hover effects

### How It Works Pipeline
Three animated feature cards explaining the system:

1. **🖐 Hand Tracking**
   - MediaPipe tracks 21 keypoints per hand in real-time
   - Recognizes ASL signs and assembles them into sentences
   - Real-time gesture recognition

2. **😐 Face Tracking**
   - 468 facial landmarks capture micro-expressions
   - Facial expressions change grammatical meaning in ASL
   - Emotion detection influences translation output

3. **🧠 LLM Translation**
   - Signs + emotions → Local Language Model
   - Contextual interpretation of emotional nuance
   - AI-modified words highlighted with wavy underlines

### Live Demo Interface
**Split-screen panel:**
- **Left side:** Dark webcam placeholder with animated SVG skeleton overlays
  - Hand tracking visualization with pulsing keypoints and connections
  - Face mesh with eyes, nose, mouth landmarks
  - Dynamic emotion badge (rotates through emotions: 😊 Excited, 😐 Neutral, 😠 Frustrated, etc.)
  - Live capture status indicator with pulse animation

- **Right side:** Real-time translation output
  - Full translated sentence with natural English phrasing
  - AI-modified words underlined with wavy cyan lines
  - Real-time metrics: Confidence %, Processing time, Current emotion
  - Animated scanline overlay for technical aesthetic

### Why It Matters
Explains the critical importance of ASL translation:
- ASL and English have fundamentally different grammar
- Facial expressions are grammatical markers, not just emotions
- Accessibility and dignity for Deaf communities
- Highlight the nuance that rule-based systems miss

### Technical Footer
- Credits MediaPipe and Local LLM
- Research demo label with year

## 🎨 Design System

### Color Palette
- **Background:** `#0a0a0f` (dark) / `#050508` (darker)
- **Primary Accent:** `#00d9ff` (electric cyan)
- **Secondary Accent:** `#00b4cc` (teal)
- **Tertiary Accent:** `#7c3aed` (purple)
- **Text Primary:** `#ffffff` (white)
- **Text Secondary:** `#a0aec0` (light gray)

### Typography
- **Heading Font:** Syne (geometric, modern)
- **Body/Code Font:** IBM Plex Mono (technical, monospaced)
- Letter spacing and font weights optimized for readability

### Visual Effects
- Animated grid background with parallax scrolling
- Floating mesh gradient elements
- Pulsing skeleton hand/face tracking overlays
- Staggered entrance animations for cards
- Scanline animation on output panel
- Smooth transitions and hover states
- Backdrop blur effects for depth

## 🚀 Getting Started

1. **Open the website locally:**
   ```bash
   # Simply open index.html in a modern browser
   open index.html
   ```

2. **No build process required** — Pure HTML, CSS, and JavaScript

3. **Responsive design** — Works on desktop, tablet, and mobile

## 📋 Browser Compatibility

- Modern browsers with CSS Grid and Flexbox support
- Works best in Chrome, Firefox, Safari, and Edge
- Requires JavaScript enabled for animations

## 🎬 Animation Features

- **Scroll-triggered animations** with Intersection Observer
- **Parallax effects** on hero section elements
- **Dynamic emotion badge** cycling through different feelings
- **Live metrics** updating in real-time
- **Output text variations** cycling through translation examples
- **Hand skeleton** with subtle movement animations
- **Pulsing keypoints** for visual emphasis
- **Smooth transitions** throughout all interactive elements

## 🔧 Customization

### Colors
Edit CSS variables in `:root` selector in `styles.css`:
```css
--accent-cyan: #00d9ff;
--accent-teal: #00b4cc;
--accent-purple: #7c3aed;
```

### Animation Timing
Modify animation durations and delays in:
- `styles.css` → `@keyframes` sections
- `script.js` → `setInterval()` functions

### Content
Edit text, emotions, and translation examples directly in:
- `index.html` → HTML structure
- `script.js` → Dynamic content arrays

## 📱 Responsive Breakpoints

- **Mobile:** 480px and below
- **Tablet:** 768px and below
- **Desktop:** 1024px and below (tablet layout)
- **Large Desktop:** 1024px and above

## ✨ Technical Highlights

- **Zero dependencies** — Pure vanilla HTML/CSS/JavaScript
- **Performance optimized** — Efficient animations with GPU acceleration
- **Accessible** — Semantic HTML, proper contrast ratios
- **Dark mode aware** — Respects system color scheme preferences
- **Modern CSS** — CSS Grid, Flexbox, custom properties, animations

## 🎓 Educational Value

This demo illustrates:
- Real-time computer vision (MediaPipe)
- Facial expression analysis
- Natural language processing with AI
- The linguistic nuances of ASL
- The importance of context and emotion in translation

## 📝 Notes

- The skeleton overlays and translation outputs are simulated for demonstration
- In a production system, these would connect to live MediaPipe and LLM APIs
- The emotion cycling is for UI demonstration purposes
- All metrics (confidence, processing time) are dynamically generated for realism

## 🌟 Future Enhancements

- Integrate actual MediaPipe APIs for live hand/face tracking
- Connect to real LLM backend for genuine translation
- Add video input from user's webcam
- Implement user authentication and session tracking
- Add translation history and saved translations
- Multi-language support
- Advanced emotion analysis
- Sign language dictionary reference

---

**Built with passion for accessibility, technology, and breaking communication barriers.** 🤝

Made for the deaf and hard of hearing community. 🙏