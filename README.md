# Electron.js Desktop & Web Application

A modern Electron.js desktop application built with TypeScript that can also run as a web application in any browser.

## Features

- ✅ TypeScript support
- ✅ Secure context isolation
- ✅ Preload script for safe API exposure
- ✅ Modern UI with responsive design
- ✅ **Tailwind CSS** - Utility-first CSS framework
- ✅ Cross-platform support (Windows, macOS, Linux)
- ✅ **Web browser support** - Run in any modern browser

## Project Structure

```
electronjs/
├── src/
│   ├── main/
│   │   └── main.ts          # Main Electron process
│   ├── preload/
│   │   └── preload.ts       # Preload script (context bridge)
│   └── renderer/
│       ├── index.html       # HTML file
│       ├── tailwind.css     # Tailwind CSS source
│       ├── style.css        # Custom styles
│       └── renderer.ts      # Renderer process script
├── dist/                    # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

1. Build TypeScript:
```bash
npm run build
```

2. Start the application:
```bash
npm start
```

Or use the dev script that builds and runs:
```bash
npm run dev
```

3. Watch mode (auto-rebuild on changes):
```bash
npm run watch
```

4. Watch CSS changes (Tailwind):
```bash
npm run watch:css
```

## Running as Web Application

You can run this application in any modern web browser:

1. **Build and run web server:**
```bash
npm run web
```

2. **Run web server without building (uses source files):**
```bash
npm run web:dev
```

3. **Open in browser:**
   - Navigate to `http://localhost:3000` in your browser
   - The application will automatically detect it's running in a browser and show web-compatible information

The application automatically detects whether it's running in Electron or a web browser and adjusts the displayed information accordingly.

## Building

The TypeScript files are compiled to JavaScript in the `dist/` directory. The main entry point is `dist/main/main.js`.

## Technologies

- **Electron**: Desktop application framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing tool
- **Node.js**: Runtime environment

## License

MIT

