# Fillora Chrome Extension - Installation Guide

## 🚀 Quick Installation

### Step 1: Load the Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the folder containing your extension files

### Step 2: Verify Installation
- You should see "Fillora - AI-Powered Job Application Automation" in your extensions list
- The extension icon should appear in your Chrome toolbar
- Click the icon to open the popup

## 🔧 Troubleshooting

### Icon Loading Issues
If you see "Could not load icon" errors:
- The extension now uses SVG icons which should work in modern Chrome
- If issues persist, you can create a simple PNG icon manually

### Manifest Loading Issues
If the manifest doesn't load:
1. Check that all required files exist:
   - `manifest.json`
   - `popup.html`
   - `popup.js`
   - `background.js`
   - `content.js`
   - `content.css`
   - `chrome-bridge.js`
   - `icons/icon48.svg`

2. Verify file permissions and syntax

### Popup Not Opening
If the popup doesn't open:
1. Check the browser console for JavaScript errors
2. Ensure all component files are properly loaded
3. Verify that React and other dependencies are accessible

## 📁 File Structure
```
fillora-chrome-extension/
├── manifest.json
├── popup.html
├── popup.js
├── background.js
├── content.js
├── content.css
├── chrome-bridge.js
├── components/
│   └── WelcomeScreen.js
├── icons/
│   ├── icon48.svg
│   └── README.md
├── utils/
├── supabase/
└── styles/
```

## 🎯 Features Available

### Core Functionality
- ✅ Welcome screen with signup/login
- ✅ Chrome extension bridge for storage and messaging
- ✅ Content script for job board integration
- ✅ Background service worker
- ✅ Basic popup interface

### Components Ready
- ✅ WelcomeScreen component
- ⚠️ Other components need to be created (LoginScreen, Dashboard, etc.)

## 🚧 Next Steps

### Complete Missing Components
To make the extension fully functional, you need to create:
1. `LoginScreen.js` - User authentication
2. `SignUpScreen.js` - User registration
3. `Dashboard.js` - Main dashboard interface
4. `OnboardingProfile.js` - Profile setup
5. `OnboardingPreferences.js` - Job preferences
6. Other components referenced in `popup.js`

### Component Creation Pattern
Follow the pattern used in `WelcomeScreen.js`:
```javascript
function ComponentName({ props }) {
  return (
    <div className="...">
      {/* Component content */}
    </div>
  );
}
```

## 🧪 Testing

### Test the Extension
1. Load the extension in Chrome
2. Click the extension icon
3. Verify the welcome screen appears
4. Test navigation between screens (when components are created)

### Test Content Script
1. Visit a job board (LinkedIn, Indeed, etc.)
2. Look for the Fillora integration button
3. Verify job information extraction works

## 🔒 Security Notes

### Permissions
The extension requests these permissions:
- `storage` - Save user data locally
- `activeTab` - Access current tab
- `scripting` - Execute scripts in tabs
- `tabs` - Manage browser tabs
- `identity` - User authentication

### Host Permissions
- Job boards: LinkedIn, Indeed, Glassdoor, Monster
- Backend services: Supabase, Fillora

## 📞 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify all files are present and properly formatted
3. Ensure Chrome is up to date
4. Try reloading the extension

## 🎉 Success!

Once loaded successfully, you should see:
- Fillora icon in your Chrome toolbar
- Popup opens with welcome screen
- Content script integrates with job boards
- Background service worker handles messaging

The extension is now ready for development and testing!

