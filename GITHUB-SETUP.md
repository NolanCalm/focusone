# GitHub Setup Guide - FocusOne

## Step 1: Initialize Git Repository

```bash
cd /Users/polo/.openclaw/workspace/focusone
git init
```

## Step 2: Create .gitignore

```bash
cat > .gitignore << 'EOF'
# OS files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/

# Build files (if we add build steps later)
dist/
build/

# Node modules (if we add dependencies later)
node_modules/

# Screenshots (create separate folder for Chrome Store)
screenshots/
EOF
```

## Step 3: Add All Files

```bash
git add .
```

## Step 4: Initial Commit

```bash
git commit -m "Initial commit: FocusOne v1.0 - One task at a time

- Chrome extension (Manifest V3)
- One task display (no lists, no overwhelm)
- Pomodoro timer (25-minute focus sessions)
- Brain dump box (capture thoughts, don't organize)
- Local-first storage (data stays on device)
- Open source (MIT License)
- Privacy-first (no data collection, no account required)"
```

## Step 5: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `focusone`
3. Description: `FocusOne - One task at a time. No lists. No overwhelm.`
4. Visibility: Public (for trust)
5. Initialize with: README, LICENSE (skip .gitignore, we created one)
6. Click "Create repository"

## Step 6: Add Remote and Push

```bash
# Replace with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/focusone.git
git branch -M main
git push -u origin main
```

## Step 7: Verify Repository

Visit https://github.com/YOUR_USERNAME/focusone to verify:
- ✅ All files are uploaded
- ✅ README.md displays correctly
- ✅ LICENSE.md is present
- ✅ PRIVACY.md is present

---

## Next Steps After GitHub Setup

### 1. Create Screenshots for Chrome Store

Take 5 screenshots of the extension:
- `screenshots/screenshot1-main-view.png`
- `screenshots/screenshot2-timer-running.png`
- `screenshots/screenshot3-brain-dump.png`
- `screenshots/screenshot4-empty-state.png`
- `screenshots/screenshot5-footer.png`

### 2. Update README with GitHub Links

Update README.md with the actual GitHub repository URL:
```markdown
## Installation

### GitHub
Clone and use in developer mode:
https://github.com/polo/focusone
```

### 3. Prepare Chrome Store Submission

See `CHROME-STORE-DESCRIPTION.md` for:
- Store listing description
- Screenshots guide
- Privacy policy URL (will be GitHub PRIVACY.md)
- Permissions explanation

---

## Git Repository Structure

```
focusone/
├── .git/
├── .gitignore
├── manifest.json          # Chrome extension manifest
├── popup.html             # Main UI
├── popup.js               # UI logic
├── background.js          # Service worker
├── icons/
│   ├── icon.svg           # Source icon
│   ├── icon16.png         # 16x16 icon
│   ├── icon48.png         # 48x48 icon
│   └── icon128.png        # 128x128 icon
├── create_icons.py        # Icon generation script
├── README.md              # Project README
├── LICENSE                # MIT License
├── PRIVACY.md             # Privacy policy
└── CHROME-STORE-DESCRIPTION.md  # Store listing guide
```

---

## Trust Benefits of Public GitHub Repository

By making the code open source:

✅ **Transparency** - Users can inspect the code
✅ **Trust** - No hidden tracking or data collection
✅ **Community** - Open for contributions
✅ **Verification** - Anyone can verify privacy claims
✅ **Credibility** - Especially important after last30days security concerns

---

## Reminder: Update Repository URL

After creating the GitHub repository, update these files:

1. `README.md` - Replace GitHub URL placeholders
2. `PRIVACY.md` - Replace GitHub Issues URL
3. `CHROME-STORE-DESCRIPTION.md` - Replace privacy policy URL
