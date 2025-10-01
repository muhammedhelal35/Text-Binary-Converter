# Text ↔ Binary Converter

A modern, responsive web application for converting text to binary and vice versa using UTF-8 encoding. Built with React and Vite, featuring a beautiful UI with dark mode support.

## Features

- **Bidirectional Conversion**: Convert text to binary and binary back to text
- **UTF-8 Encoding**: Full support for Unicode characters including:
  - English text
  - Arabic text 
  - Emojis and special characters
  - All international characters
- **Modern UI/UX**: 
  - Responsive design that works on all devices
  - Dark mode support (automatic based on system preference)
  - Beautiful gradient design with smooth animations
  - Intuitive two-panel layout
- **User-Friendly Features**:
  - Copy to clipboard functionality
  - Load example text with one click
  - Clear all fields button
  - Real-time error handling
  - Character validation for binary input
- **Technical Excellence**:
  - Built with React 19.1.1
  - Vite for fast development and building
  - ESLint for code quality
  - Modern CSS with custom properties
  - Monospace font for binary display

## Live Demo

[**Try it live here**](https://text-binary-converter-ebon.vercel.app/)

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammedhelal35/text-binary-converter.git
   cd text-binary-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## Usage

### Converting Text to Binary

1. Enter any text in the left panel (Text area)
2. Click "Convert to Binary" button
3. The binary representation appears in the right panel
4. Use "Copy Binary" to copy the result to clipboard

### Converting Binary to Text

1. Enter binary data in the right panel (Binary area)
   - Each byte must be exactly 8 bits
   - Separate bytes with spaces or newlines
   - Example: `01101000 01100101 01101100 01101100 01101111`
2. Click "Convert to Text" button
3. The decoded text appears in the left panel

### Example

Try the example text: `مرحبا , Hello 👋`

This will convert to:
```
11010100 11010011 11010100 11010010 11010100 11010011 11010100 11010010 11010100 11010011 00100000 00101100 00100000 01001000 01100101 01101100 01101100 01101111 00100000 11110000 10011111 10010001 10001011
```

## Technical Details

### Encoding Details
- **UTF-8 Encoding**: Uses JavaScript's native `TextEncoder` and `TextDecoder` APIs
- **Byte Format**: Each character is represented as 8-bit binary values
- **Character Support**: Full Unicode support (1-4 bytes per character)
- **Validation**: Strict validation ensures proper binary format

### Technology Stack
- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Modern CSS with custom properties
- **Code Quality**: ESLint with React-specific rules
- **Development**: Hot module replacement for fast development

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Project Structure

```
text-binary-converter/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── TextBinaryConverter.jsx    # Main converter component
│   ├── TextBinaryConverter.css    # Component styles
│   ├── App.jsx                    # App component
│   ├── App.css                    # App styles
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json                   # Dependencies and scripts
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## Design Features

### Color System
- **Primary**: Blue gradient (`#2563eb` to `#8b5cf6`)
- **Success**: Green (`#10b981`)
- **Error**: Red (`#ef4444`)
- **Warning**: Amber (`#f59e0b`)

### Dark Mode
- Automatically detects system preference
- Smooth transitions between themes
- Optimized contrast ratios

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly button sizes

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Drag the `dist` folder to Netlify
3. Configure build settings if needed

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run build && npm run deploy`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request


## Acknowledgments

- Built with [React](https://reactjs.org/)
- Bundled with [Vite](https://vitejs.dev/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Font: Inter and SF Mono

## Support

If you have any questions or issues:
- Open an issue on GitHub