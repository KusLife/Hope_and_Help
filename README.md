# Help Hope Landing Page

A humanitarian volunteering platform that connects homeless people worldwide with professionals who want to donate their time and services for free.

## Features

- 🎨 Hand-drawn, sketchy aesthetic using blue and yellow colors
- 📱 Fully responsive design
- ⚡ Built with React, TypeScript, and Tailwind CSS v4
- 🎯 Clear explanation of how both sides work (requesting help vs volunteering)

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your computer:
- Download from [nodejs.org](https://nodejs.org/) (LTS version recommended)
- This installs both Node.js and npm

### Installation & Setup

1. **Extract the project files** to your desired folder

2. **Open terminal/command prompt** in the project folder

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to `http://localhost:3000`

That's it! Your Help Hope landing page should now be running locally with hot reload enabled.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
├── App.tsx                 # Main app component
├── main.tsx               # React app entry point
├── index.html             # HTML template
├── components/            # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Stats.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── styles/
│   └── globals.css        # Tailwind CSS v4 styles
└── package.json           # Dependencies and scripts
```

### Troubleshooting

**Port already in use?**
- Vite will automatically find an available port (3001, 3002, etc.)

**Build errors?**
- Make sure all dependencies installed: `npm install`
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**Styling issues?**
- The project uses Tailwind CSS v4 - make sure you're using compatible classes

## Design System

The project uses a custom design system with:
- **Brand Colors**: Yellow (#FFD700) and Blue (#87CEEB)
- **Hand-drawn aesthetic** with dashed borders and sketchy elements
- **Responsive typography** system
- **Base font size**: 14px

## Components

- **Header**: Navigation with volunteer/request help CTAs
- **Hero**: Main landing section with background image
- **Features**: Key platform features
- **HowItWorks**: Step-by-step process for both sides
- **Stats**: Impact numbers and statistics
- **CTA**: Call-to-action section
- **Footer**: Links and company information

## Technologies

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS v4** for styling
- **Lucide React** for icons