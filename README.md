# Aura - Student Hub

A modern desktop application built with Svelte, TypeScript, and Tauri featuring multiple productivity tools for students.

## 🚀 Quick Install

**For Windows users, simply:**

### Primary Installation Method (Recommended)
```bash
# Double-click this MSI installer:
src-tauri\target\release\bundle\msi\Aura - Student Hub_1.0.0_x64_en-US.msi
```

The MSI installer is the standard Windows installation package and handles installation automatically.

### Alternative Installer
- **NSIS Setup**: `src-tauri\target\release\bundle\nsis\Aura - Student Hub_1.0.0_x64-setup.exe`

## 📋 System Requirements

- **OS**: Windows 10 or later (64-bit)
- **RAM**: 4GB minimum
- **Storage**: 100MB free space
- **Display**: 1280x720 minimum resolution

## ✨ What's Included

After installation, you'll get:

### Core Application
- **Aura - Student Hub** desktop application
- **Start Menu** shortcut

### Features
- **Dashboard**: Overview and quick access to all tools
- **Timetable**: Manage your class schedule
- **Assignments**: Track and organize assignments
- **Grades**: Monitor academic performance
- **Notes**: Take and organize study notes
- **Pomodoro**: Focus timer for productive study sessions
- **Modern UI**: Clean design with light/dark mode support

## Features

### Dashboard
- Overview of all app features
- Quick access to tools
- Academic metrics and progress tracking

### Timetable
- View your weekly class schedule
- Add and manage course timings
- Visual schedule layout

### Assignments
- Track upcoming assignments
- Set due dates and priorities
- Mark assignments as complete

### Grades
- Monitor course grades
- GPA calculation
- Academic performance insights

### Notes
- Create and organize study notes
- Link notes to specific courses
- Search and filter notes

### Pomodoro Timer
- 25-minute focus sessions
- Short and long breaks
- Session tracking and statistics

## Installation

1. Clone or download the project
2. Install dependencies: `npm install`
3. Run in development: `npm run dev`
4. Build for production: `npm run build`
5. Package for your platform: `npm run tauri build`

## Technologies Used

- **Frontend**: Svelte + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **Desktop App**: Tauri
- **Icons**: Custom SVG icons
- **Charts**: Recharts
- **Progress Bars**: React Circular Progressbar
- **Desktop App**: Tauri

## Utter Tab Features

### Recording Interface
- Start/stop recording with visual feedback
- Real-time recording timer
- Audio quality settings
- Device selection

### Recordings Management
- View all recordings in a clean grid layout
- Play recordings directly in the app
- Recording metadata (duration, date, status)
- Status badges (completed, processing, failed)

### Analytics Dashboard
- Recording statistics with circular progress bars
- Activity charts showing recording patterns
- Quick stats widgets
- Performance metrics

## Design Features

- **Dark/Light Mode**: Automatic theme switching
- **Glass Morphism**: Modern backdrop blur effects
- **Smooth Animations**: Framer Motion transitions
- **Responsive Design**: Works on different screen sizes
- **Professional UI**: Clean, modern interface design

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run tauri dev` - Run in Tauri development mode
- `npm run tauri build` - Build Tauri app for your platform

### Project Structure

```
src/
├── components/          # Reusable components
│   ├── UtterTab.tsx    # Main Utter tab component
│   └── ...
├── App.tsx             # Main application component
├── App.css             # Global styles
└── main.tsx           # Application entry point
```

## Contributing

Feel free to contribute to the project by:
- Adding new features
- Improving the UI/UX
- Fixing bugs
- Adding documentation

## License

This project is open source and available under the MIT License.