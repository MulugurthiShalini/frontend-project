# Troubleshooting Guide

## Common Issues and Solutions

### Issue 1: Application Won't Start

**Symptoms**: Error when running `npm start`

**Solutions**:

1. **Clear npm cache and reinstall**
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

2. **Check Node version**
   ```bash
   node --version
   ```
   Ensure you have Node.js v14 or higher

3. **Port already in use**
   - If port 3000 is busy, React will ask to use another port
   - Or manually kill the process using port 3000

---

### Issue 2: Tailwind Styles Not Loading

**Symptoms**: Page loads but no styling appears

**Solutions**:

1. **Verify Tailwind installation**
   ```bash
   npm list tailwindcss
   ```

2. **Check tailwind.config.js exists**
   - File should be in root directory
   - Content paths should include `./src/**/*.{js,jsx,ts,tsx}`

3. **Verify index.css has Tailwind directives**
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

4. **Restart development server**
   ```bash
   npm start
   ```

---

### Issue 3: Module Not Found Errors

**Symptoms**: `Module not found: Can't resolve './pages/...'`

**Solutions**:

1. **Check file paths are correct**
   - Windows uses backslashes in file system but forward slashes in imports
   - Imports should use: `'./pages/Landing'`

2. **Verify all files exist**
   ```bash
   dir src\pages /s
   ```

3. **Check file extensions**
   - All React components should end with `.js` or `.jsx`

---

### Issue 4: React Router Not Working

**Symptoms**: Blank page or routing errors

**Solutions**:

1. **Verify react-router-dom version**
   ```bash
   npm list react-router-dom
   ```
   Should be v6 or higher

2. **Check BrowserRouter is wrapping Routes**
   - App.js should have `<Router>` wrapping `<Routes>`

3. **Verify all route paths start with /**
   - Correct: `path="/admin/login"`
   - Wrong: `path="admin/login"`

---

### Issue 5: Images Not Loading

**Symptoms**: Broken image icons on product cards

**Solutions**:

1. **Check internet connection**
   - Images are loaded from Unsplash CDN
   - Requires active internet connection

2. **Use placeholder if offline**
   - Replace image URLs with local placeholders
   - Or use: `https://via.placeholder.com/400`

---

### Issue 6: Build Fails

**Symptoms**: `npm run build` shows errors

**Solutions**:

1. **Check for syntax errors**
   - Look at the error message for file and line number
   - Common issues: missing semicolons, unclosed tags

2. **Verify all imports are correct**
   - Check component names match file names
   - Ensure all imported files exist

3. **Clear build cache**
   ```bash
   rm -rf build
   npm run build
   ```

---

### Issue 7: Blank Page After Login

**Symptoms**: Page is blank after clicking login

**Solutions**:

1. **Check browser console for errors**
   - Press F12 to open developer tools
   - Look for red error messages

2. **Verify localStorage is working**
   - Some browsers block localStorage in private mode
   - Try in normal browser mode

3. **Check route paths match**
   - Login should navigate to correct dashboard path

---

### Issue 8: Slow Performance

**Symptoms**: Application is slow or laggy

**Solutions**:

1. **Use production build**
   ```bash
   npm run build
   npm install -g serve
   serve -s build
   ```

2. **Clear browser cache**
   - Hard refresh: Ctrl + Shift + R (Windows)
   - Or clear cache in browser settings

3. **Close unnecessary browser tabs**
   - Development mode uses more resources

---

### Issue 9: ESLint Warnings

**Symptoms**: Yellow warnings in console

**Solutions**:

1. **These are just warnings, not errors**
   - Application will still work
   - Can be ignored for demo purposes

2. **To fix warnings**
   - Follow the suggestions in warning messages
   - Add missing dependencies to useEffect arrays
   - Remove unused variables

---

### Issue 10: npm install Fails

**Symptoms**: Errors during `npm install`

**Solutions**:

1. **Update npm**
   ```bash
   npm install -g npm@latest
   ```

2. **Use legacy peer deps**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Try yarn instead**
   ```bash
   npm install -g yarn
   yarn install
   yarn start
   ```

---

## Quick Fixes

### Reset Everything
```bash
# Delete everything and start fresh
rm -rf node_modules package-lock.json build
npm cache clean --force
npm install
npm start
```

### Force Clean Build
```bash
# Clean and rebuild
npm run build
# If build succeeds, start dev server
npm start
```

### Check All Dependencies
```bash
npm list --depth=0
```

---

## Getting Help

### Check These First
1. ✅ Node.js version (v14+)
2. ✅ npm version (v6+)
3. ✅ Internet connection (for CDN images)
4. ✅ Port 3000 available
5. ✅ All files present in src folder

### Useful Commands
```bash
# Check versions
node --version
npm --version

# List installed packages
npm list

# Check for outdated packages
npm outdated

# Audit for vulnerabilities
npm audit
```

---

## Still Having Issues?

1. **Check the error message carefully**
   - Read the full error, not just the first line
   - Note the file name and line number

2. **Search the error online**
   - Copy the error message
   - Search on Stack Overflow or GitHub

3. **Verify project structure**
   - Compare with COMPONENTS.md
   - Ensure all files are in correct folders

4. **Try the example commands**
   - Follow QUICKSTART.md step by step
   - Don't skip any steps

---

## Prevention Tips

1. **Always use npm install before starting**
2. **Don't modify node_modules folder**
3. **Keep Node.js and npm updated**
4. **Use consistent file naming**
5. **Test after each major change**
6. **Commit working code to git**

---

**Last Updated**: 2024
**Status**: Tested and Working ✅
