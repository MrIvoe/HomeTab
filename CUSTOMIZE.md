# 🔗 How to Customize Your Homepage Links

## Easy Link Customization

All bookmark links are stored in the `links.json` file. You can easily add, remove, or modify links by editing this file.

## File Structure

The `links.json` file contains 6 categories:
- `quickAccess` - Your most used sites
- `social` - Social media platforms  
- `business` - Work and productivity tools
- `learning` - Educational and development resources
- `tools` - Utilities and helpful tools
- `entertainment` - Streaming and fun sites

## How to Add a New Link

1. Open `links.json` in any text editor
2. Find the category where you want to add the link
3. Add a new entry with this format:

```json
{
  "name": "Site Name",
  "url": "https://example.com", 
  "icon": "fas fa-star"
}
```

## Example: Adding YouTube to Quick Access

```json
"quickAccess": [
  {
    "name": "Google",
    "url": "https://google.com",
    "icon": "fab fa-google"
  },
  {
    "name": "YouTube", 
    "url": "https://youtube.com",
    "icon": "fab fa-youtube"
  }
]
```

## Icon Options

Use Font Awesome icons. Popular options:
- `fas fa-star` - Star
- `fas fa-home` - Home  
- `fas fa-globe` - Globe
- `fab fa-[sitename]` - Brand icons (facebook, twitter, etc.)

Find more icons at: https://fontawesome.com/icons

## Tips

- Make sure to use proper JSON format (commas, quotes, brackets)
- Test your JSON at https://jsonlint.com/ if you have issues
- Refresh the page after saving changes to see updates
- You can add unlimited links to any category

## Adding New Categories

To add a completely new category:

1. Add it to `links.json`:
```json
"gaming": [
  {
    "name": "Steam",
    "url": "https://steam.com", 
    "icon": "fab fa-steam"
  }
]
```

2. Add the HTML section to `index.html`:
```html
<div class="bookmark-section">
  <h3><i class="fas fa-gamepad"></i> Gaming</h3>
  <div class="bookmark-grid" id="gamingGrid"></div>
</div>
```

That's it! Your homepage will automatically load the new links.
