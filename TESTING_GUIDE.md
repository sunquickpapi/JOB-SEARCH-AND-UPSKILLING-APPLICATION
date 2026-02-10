# Hover-to-Speech Testing Guide

## Quick Test Instructions

### 1. Enable Accessibility Features

1. Open `mainpage.html` in your browser
2. Click the **sliders icon** in the top right corner
3. Check the **"Visual Impairment (Low Vision/Blindness)"** checkbox
4. Click **"Apply Filters & Update Recommendations"**
5. You should hear: *"Accessibility features enabled. Hover your cursor over any text or button to hear it read aloud."*
6. The page should switch to **high contrast mode** (black text on white background)

---

### 2. Test Hover-to-Speech on Main Page

**Test these elements by hovering over them:**

- ✅ **Welcome message** - Should read "Welcome, [Your Name]"
- ✅ **Job cards** - Should read job title and company
- ✅ **Bookmark buttons** - Should read "Bookmark" or button text
- ✅ **Bottom navigation icons** - Should read "Home", "Search", "Skills", etc.
- ✅ **Disability profile button** - Should read the button text

---

### 3. Test on Search Page

1. Navigate to `search.html` (click Search in bottom nav or hover and click)
2. **Hover over:**
   - ✅ Search input field - Should read placeholder text
   - ✅ Filter dropdowns - Should read dropdown labels
   - ✅ Job cards in results - Should read job titles
   - ✅ Apply filters button - Should read "Apply Filters"

---

### 4. Test on Job Detail Page

1. Click any job card to go to `jobdetail.html`
2. **Hover over:**
   - ✅ Job title - Should read the job title
   - ✅ Company name - Should read company name
   - ✅ Salary information - Should read salary text
   - ✅ Apply button - Should read "Apply Now"
   - ✅ Back button - Should read navigation text

---

### 5. Test on Profile Page

1. Navigate to `profile.html` (click Profile in bottom nav)
2. **Hover over:**
   - ✅ Profile name - Should read your name
   - ✅ Email field - Should read email address
   - ✅ Edit Profile button - Should read "Edit Profile"
   - ✅ Settings options - Should read each setting label

---

### 6. Test on Community Page

1. Navigate to `community.html`
2. **Hover over:**
   - ✅ Forum cards - Should read forum names
   - ✅ Join buttons - Should read "Join" or "Joined"
   - ✅ Question posts - Should read question titles
   - ✅ Ask button - Should read "Ask"

---

### 7. Test on Skills Page

1. Navigate to `skills.html`
2. **Hover over:**
   - ✅ Course cards - Should read course titles
   - ✅ Course descriptions - Should read description text
   - ✅ Enroll buttons - Should read "Enroll Now"
   - ✅ Progress indicators - Should read progress text

---

### 8. Test Keyboard Navigation (Tab Key)

1. Press **Tab** key to move through elements
2. Each focused element should be **read aloud automatically**
3. Press **Shift+Tab** to go backward
4. Focused elements should have a **gold outline** in high contrast mode

---

### 9. Test Cross-Page Persistence

1. Enable accessibility on `mainpage.html`
2. Navigate to any other page
3. ✅ High contrast mode should **still be active**
4. ✅ Hover-to-speech should **still work**
5. ✅ Settings should **persist across all pages**

---

### 10. Test Disable Functionality

1. Go back to `mainpage.html`
2. Click the **sliders icon** again
3. **Uncheck** "Visual Impairment"
4. Click **"Apply"**
5. ✅ High contrast mode should **turn off**
6. ✅ Hover-to-speech should **stop working**
7. Navigate to other pages - features should remain **disabled**

---

## Expected Behavior Summary

| Feature | Expected Result |
|---------|----------------|
| **Hover Delay** | 200ms delay before speech starts |
| **Hover Away** | Speech stops when cursor leaves element |
| **New Hover** | New element interrupts previous speech |
| **Tab Navigation** | Focused elements read aloud automatically |
| **High Contrast** | Black text on white, thick borders, gold focus |
| **Cross-Page** | Settings persist across all pages |
| **localStorage** | Settings survive page refresh |

---

## Troubleshooting

### No Speech Output

- Check browser console for errors
- Ensure browser supports Web Speech API (Chrome, Edge, Safari work best)
- Try refreshing the page
- Check system volume is not muted

### High Contrast Not Working

- Check browser console for CSS loading errors
- Verify `accessibility-highcontrast.css` is in the same folder
- Try hard refresh (Ctrl+F5)

### Settings Not Persisting

- Check browser allows localStorage
- Check browser console for localStorage errors
- Try clearing browser cache and retesting

---

## Browser Compatibility

| Browser | Hover-to-Speech | High Contrast | localStorage |
|---------|----------------|---------------|--------------|
| Chrome | ✅ Full Support | ✅ | ✅ |
| Edge | ✅ Full Support | ✅ | ✅ |
| Safari | ✅ Full Support | ✅ | ✅ |
| Firefox | ⚠️ Limited TTS | ✅ | ✅ |

> **Note**: Firefox has limited Web Speech API support. Use Chrome, Edge, or Safari for best experience.
