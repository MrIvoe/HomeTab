# 🚀 GitHub Pages Deployment Guide

## Quick Setup for https://username.github.io/Home/

### 1. Create Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `Home` (case-sensitive)
3. Make it public
4. Don't initialize with README (we have our own)

### 2. Upload Files
```bash
# Clone your new repository
git clone https://github.com/yourusername/Home.git
cd Home

# Copy all files from this project to the repository folder
# Then commit and push:
git add .
git commit -m "Initial homepage setup"
git push origin main
```

### 3. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select "Deploy from a branch"
5. Choose **main** branch and **/ (root)** folder
6. Click **Save**

### 4. Access Your Homepage
Your homepage will be available at:
`https://yourusername.github.io/Home/`

*Note: Replace "yourusername" with your actual GitHub username*

## 🔧 Easy Link Management

### Using the Quick Add Feature:
1. Click the ⚙️ floating settings button
2. Scroll to "Quick Add Links" section
3. Enter:
   - **Name**: Display name for the link
   - **URL**: Full website URL (https://example.com)
   - **Category**: Choose from existing categories
4. Click "Add Link"

### Auto-Icon Detection:
The system automatically detects and assigns appropriate icons for popular websites:
- Google services → Google icon
- Social media → Platform-specific icons
- Microsoft services → Microsoft icon
- Development tools → Relevant icons
- Generic sites → Globe icon

### Manual Link Management:
1. Hover over any bookmark tile
2. Click the ❌ button to delete
3. Use "Add Bookmark" button in any category for manual entry

## 📱 Features for GitHub Pages:

### ✅ What Works:
- ✅ All bookmark management
- ✅ Theme switching (Light/Dark)
- ✅ Search engine selection
- ✅ Weather widget (with mock data)
- ✅ Real-time clock
- ✅ Data export/import
- ✅ Responsive design
- ✅ Offline functionality (service worker)

### 🔄 To Enable Real Weather:
1. Sign up for free API at [OpenWeatherMap](https://openweathermap.org/api)
2. Replace mock weather data in `script.js` with real API calls
3. Add your API key to the weather function

## 🎨 Customization:

### Colors:
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;    /* Main blue */
    --secondary-color: #764ba2;  /* Purple */
    --accent-color: #f093fb;     /* Pink */
}
```

### Default Categories:
Edit `defaultCategories` in `script.js` to change default bookmarks

### Layout:
- Use settings panel to change category columns (1-3)
- Tiles automatically adjust to fit screen size
- Mobile-optimized responsive design

## 🔒 Privacy & Security:
- All data stored locally in browser
- No external tracking
- Weather location permission requested only when needed
- Can disable weather entirely in settings

## 📊 Performance:
- Fast loading (~50KB total)
- Minimal dependencies (Font Awesome + Google Fonts)
- Service worker for offline access
- Optimized images and animations

---

**Your homepage is now ready for GitHub Pages! 🎉**
