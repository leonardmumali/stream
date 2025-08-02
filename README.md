# Stream Video Platform

A professional video recording and meeting platform with AI assistance, industry-specific branding, comprehensive meeting management, and advanced teleprompter functionality.

## 🚀 Features

### 🎥 **Professional Video Recording**
- **High-quality video capture** with customizable resolution (up to 4K)
- **Multiple output formats** (WebM, MP4) with optimized encoding
- **Real-time video processing** with background removal and virtual backgrounds
- **Advanced recording controls** with pause/resume functionality
- **Automatic file download** with timestamped naming

### 🎭 **Advanced Teleprompter System**
- **Real-time text scrolling** with adjustable speed (1-100%)
- **Multiple display positions**:
  - Below video (editing mode)
  - Right side preview (side-by-side)
  - Overlay mode (appears on video during recording)
- **Customizable appearance**: Font size (12-48px), text color, positioning
- **Smart positioning**: Teleprompter appears in same position during recording as preview
- **Smooth scrolling** with CSS transforms and text repetition
- **Reset functionality** to return to beginning

### 🎨 **Background & Branding**
- **Virtual backgrounds**: Upload custom images or use solid colors
- **Chroma key removal**: Advanced green/blue screen detection
- **Logo overlays**: Position logos in corners with customizable size
- **Lower third graphics**: Professional name/title overlays
- **Industry-specific branding**: Healthcare, legal, education templates

### 🤖 **AI-Powered Features**
- **AI Meeting Assistant**: Smart meeting summaries and insights
- **Live transcription**: Real-time speech-to-text conversion
- **Smart scheduling**: AI-powered meeting coordination
- **Automated workflows**: Industry-specific process automation

### 🏥 **Industry-Specific Modules**

#### **Telehealth Module**
- **HIPAA-compliant** video consultations
- **Patient information management**
- **Vital signs tracking**
- **Consent management**
- **Secure session handling**

#### **Meeting Platform**
- **Zoom-like features**: Screen sharing, chat, participant management
- **Recording capabilities**: HD video & audio up to 1,000 participants
- **Breakout rooms**: Group collaboration tools
- **Polls and surveys**: Interactive meeting features

### ⚙️ **Advanced Settings**
- **Output customization**: Resolution, format, bitrate control
- **Display modes**: Desktop, browser, window capture
- **Audio settings**: Microphone selection and audio processing
- **Performance optimization**: Smart processing based on effects enabled

## 🛠️ Technical Features

### **Performance Optimizations**
- **Smart stream selection**: Uses original stream when no effects enabled
- **Optimized frame rate**: Consistent 30 FPS for smooth recording
- **Reduced bitrate**: 2.5Mbps for better performance
- **Conditional processing**: Only processes video when effects are needed

### **Browser Compatibility**
- **Modern browser support**: Chrome, Firefox, Safari, Edge
- **MediaRecorder API**: Multiple format support with fallbacks
- **Canvas-based processing**: Real-time video effects
- **Responsive design**: Works on desktop and tablet

### **Security & Privacy**
- **Local processing**: All video processing happens in browser
- **No cloud storage**: Files saved directly to user's computer
- **Privacy-focused**: No data sent to external servers
- **Secure recording**: End-to-end encryption for sensitive content

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/stream-video-platform.git
   cd stream-video-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 Usage Guide

### **Basic Recording**
1. Allow camera and microphone permissions
2. Click "Start Recording" to begin
3. Use pause/resume controls as needed
4. Click "Stop Recording" to save the file

### **Teleprompter Setup**
1. Navigate to the Teleprompter section
2. Paste or type your script text
3. Adjust font size, color, and position
4. Click "Start Scroll" to test the scrolling
5. Choose position: Below Video, Right Side Preview, or Overlay

### **Background Effects**
1. Go to Settings → Background
2. Choose background type: None, Color, Image, or Video
3. Upload custom images or select colors
4. Enable chroma key removal for green/blue screens

### **Branding Setup**
1. Navigate to Settings → Branding
2. Upload your logo and position it
3. Configure lower third graphics
4. Select industry-specific templates

## 🔧 Configuration

### **Environment Variables**
Create a `.env` file in the root directory:
```env
VITE_APP_TITLE=Stream Video Platform
VITE_APP_VERSION=1.0.0
```

### **Output Settings**
- **Resolution**: 1280x720 (default), up to 4K
- **Format**: WebM (default), MP4 support
- **Frame Rate**: 30 FPS
- **Bitrate**: 2.5Mbps (optimized)

## 🏗️ Project Structure

```
stream-video-platform/
├── src/
│   ├── components/
│   │   ├── VideoRecorder.jsx      # Main recording component
│   │   ├── Teleprompter.jsx       # Teleprompter functionality
│   │   ├── Controls.jsx           # Recording controls
│   │   ├── Settings.jsx           # Configuration panel
│   │   ├── BackgroundRemover.jsx  # Background processing
│   │   ├── VirtualBackground.jsx  # Virtual background effects
│   │   ├── BrandingOverlay.jsx    # Logo and graphics
│   │   ├── MeetingDashboard.jsx   # Meeting platform
│   │   ├── TelehealthModule.jsx   # Healthcare features
│   │   ├── AIMeetingAssistant.jsx # AI features
│   │   └── IndustryBranding.jsx   # Industry templates
│   ├── App.jsx                    # Main application
│   └── main.jsx                   # Entry point
├── public/                        # Static assets
├── package.json                   # Dependencies
├── vite.config.js                 # Build configuration
└── README.md                      # This file
```

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
```

### **Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

### **Deploy to Netlify**
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animation library
- **Heroicons** - Icon library
- **MediaRecorder API** - Video recording capabilities

## 📞 Support

For support, email support@streamvideoplatform.com or create an issue in this repository.

---

**Made with ❤️ for professional video creators and meeting facilitators**
