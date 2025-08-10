# 🚀 Quick Translation Guide

## ✅ **COMPLETED COMPONENTS:**
- ✅ Hero Banner (HeroBanner.jsx)
- ✅ Navigation Menu (App.jsx)
- ✅ Footer (App.jsx)
- ✅ Timeline Component (Timeline.jsx)
- ✅ Gallery Component (SmallImages.jsx)

## 🔄 **REMAINING COMPONENTS TO TRANSLATE:**

### 1. **RSVPForm.jsx**
### 2. **DressCode.jsx**
### 3. **Rules.jsx (Guidelines)**
### 4. **Roadmap.jsx (Locations)**

---

## 📝 **Quick 3-Step Process for Each Component:**

### **Step 1: Import useTranslation**
```jsx
import { useTranslation } from 'react-i18next';

const YourComponent = () => {
  const { t } = useTranslation();
  // ... rest of component
};
```

### **Step 2: Replace Hard-coded Text**
```jsx
// Before:
<h1>Wedding Guidelines</h1>

// After:
<h1>{t('guidelines.title')}</h1>
```

### **Step 3: Add Keys to Translation Files**

**English (en.json):**
```json
{
  "guidelines": {
    "title": "Wedding Guidelines"
  }
}
```

**Armenian (hy.json):**
```json
{
  "guidelines": {
    "title": "Հարսանիքի ուղեցույցներ"
  }
}
```

---

## 🎯 **TEST YOUR CHANGES:**

1. **Save files**
2. **Switch languages** using the flag dropdown
3. **Verify text changes** in both languages
4. **Check mobile responsiveness**

---

## 🆘 **Need Help?**

- **Translation keys** are in `src/i18n/locales/`
- **English**: `en.json`
- **Armenian**: `hy.json`
- **All translation keys** are already provided in both files
- **Just follow the 3-step process** above!

---

## 🏁 **Current Status:**

**✅ Working:** Hero, Navigation, Footer, Timeline, Gallery
**🔄 Next:** RSVP Form, Dress Code, Guidelines, Locations

**Language Switcher:** ✅ Fully functional in navigation
**Responsive:** ✅ Works on all devices
**Persistent:** ✅ Remembers user choice
