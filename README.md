# PopX Application Setup Guide

This guide will help you set up the PopX application on your laptop for local development.

## Prerequisites

Make sure you have the following installed on your laptop:
- **Node.js** (version 14 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **VS Code** - Download from [code.visualstudio.com](https://code.visualstudio.com/)

## Setup Instructions

### Step 1: Create Project Folder
1. Create a new folder on your desktop called `popx-app`
2. Open VS Code
3. Go to `File > Open Folder` and select the `popx-app` folder

### Step 2: Create Project Files
Create the following files and folders in your project:

```
popx-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.js
│   │   │   ├── Input.js
│   │   │   ├── RadioGroup.js
│   │   │   ├── Card.js
│   │   │   ├── Avatar.js
│   │   │   └── index.js
│   │   └── layout/
│   │       ├── PageLayout.js
│   │       ├── BackButton.js
│   │       ├── BrandLogo.js
│   │       └── index.js
│   ├── pages/
│   │   ├── WelcomePage.js
│   │   ├── CreateAccountPage.js
│   │   ├── SignInPage.js
│   │   ├── AccountSettingsPage.js
│   │   └── index.js
│   ├── components/
│   │   └── tabs/
│   │       ├── ProfileTab.js
│   │       ├── SecurityTab.js
│   │       ├── PreferencesTab.js
│   │       ├── BillingTab.js
│   │       └── index.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

### Step 3: Copy Configuration Files
Copy all the provided code files into their respective locations.

### Step 4: Install Dependencies
1. Open terminal in VS Code (`Terminal > New Terminal`)
2. Run the following commands:

```bash
# Install dependencies
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind CSS
npx tailwindcss init -p
```

### Step 5: Start the Application
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Development Tips

### VS Code Extensions (Recommended)
- **ES7+ React/Redux/React-Native snippets** - For React code snippets
- **Auto Rename Tag** - Automatically rename paired HTML/JSX tags
- **Bracket Pair Colorizer** - Color matching brackets
- **Prettier - Code formatter** - Format your code automatically
- **Tailwind CSS IntelliSense** - Autocomplete for Tailwind classes

### Useful VS Code Shortcuts
- `Ctrl + ` ` - Open/close terminal
- `Ctrl + P` - Quick file search
- `Ctrl + Shift + P` - Command palette
- `Ctrl + /` - Toggle comment
- `Alt + Shift + F` - Format document

### Making Changes
1. Edit any file in the `src` folder
2. Save the file (`Ctrl + S`)
3. The browser will automatically refresh with your changes

## Project Structure Explanation

- **src/components/ui/** - Reusable UI components (buttons, inputs, etc.)
- **src/components/layout/** - Layout components (page wrapper, navigation, etc.)
- **src/pages/** - Main page components
- **src/components/tabs/** - Tab content components for account settings
- **src/App.js** - Main application component with routing
- **src/index.js** - Application entry point

## Troubleshooting

### If you get permission errors:
```bash
sudo npm install
```

### If npm start fails:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### If Tailwind styles don't work:
Make sure your `tailwind.config.js` and `postcss.config.js` are properly configured.

## Next Steps

Once everything is set up:
1. Start making your changes in VS Code
2. Test your changes in the browser
3. Use `git` for version control (optional but recommended)

Happy coding! 🚀