# 🌍 Localization Guide for Wedding Website

This guide explains how to add translations to your wedding website components and how to manage the multilingual content.

## 📁 Project Structure

```
src/
├── i18n/
│   ├── index.js          # i18n configuration
│   └── locales/
│       ├── en.json       # English translations
│       └── hy.json       # Armenian translations
├── components/
│   ├── LanguageSwitcher.jsx  # Language switcher component
│   └── [other components]
```

## 🔧 How to Add Translations to Components

### 1. Import useTranslation Hook
```jsx
import { useTranslation } from 'react-i18next';

const YourComponent = () => {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('sectionName.title')}</h1>
      <p>{t('sectionName.description')}</p>
    </div>
  );
};
```

### 2. Add Translation Keys to JSON Files

**English (en.json):**
```json
{
  "sectionName": {
    "title": "Your Title",
    "description": "Your description text"
  }
}
```

**Armenian (hy.json):**
```json
{
  "sectionName": {
    "title": "Ձեր վերնագիր",
    "description": "Ձեր նկարագրության տեքստ"
  }
}
```

## 📝 Translation Keys Structure

### Current Available Keys:

#### Hero Section
- `hero.coupleNames` - Couple's names
- `hero.gettingMarried` - "We're Getting Married"
- `hero.weddingDate` - Wedding date
- `hero.location` - Wedding location
- `hero.rsvpButton` - RSVP button text
- `hero.scrollDown` - Scroll down text

#### Navigation
- `navigation.gallery` - Gallery link
- `navigation.timeline` - Timeline link
- `navigation.locations` - Locations link
- `navigation.dressCode` - Dress Code link
- `navigation.guidelines` - Guidelines link
- `navigation.rsvp` - RSVP link

#### RSVP Form
- `rsvp.title` - Form title
- `rsvp.subtitle` - Form subtitle
- `rsvp.name` - Name field
- `rsvp.email` - Email field
- `rsvp.phone` - Phone field
- `rsvp.attendance` - Attendance question
- `rsvp.attendanceYes` - Yes option
- `rsvp.attendanceNo` - No option
- `rsvp.guestCount` - Guest count field
- `rsvp.dietaryRestrictions` - Dietary restrictions field
- `rsvp.message` - Message field
- `rsvp.submit` - Submit button
- `rsvp.submitting` - Submitting state
- `rsvp.success` - Success message
- `rsvp.error` - Error message

#### Timeline
- `timeline.title` - Section title
- `timeline.subtitle` - Section subtitle
- `timeline.ceremony.*` - Ceremony details
- `timeline.cocktails.*` - Cocktail hour details
- `timeline.reception.*` - Reception details
- `timeline.dancing.*` - Dancing details

#### Dress Code
- `dressCode.title` - Section title
- `dressCode.subtitle` - Section subtitle
- `dressCode.women.*` - Women's dress code
- `dressCode.men.*` - Men's dress code

#### Locations
- `locations.title` - Section title
- `locations.ceremony.*` - Ceremony location details
- `locations.reception.*` - Reception location details
- `locations.getDirections` - Directions button

#### Guidelines
- `guidelines.title` - Section title
- `guidelines.subtitle` - Section subtitle
- `guidelines.unplugged.*` - Unplugged ceremony info
- `guidelines.arrival.*` - Arrival time info
- `guidelines.gifts.*` - Gifts info
- `guidelines.children.*` - Children policy

#### Gallery
- `gallery.title` - Gallery title
- `gallery.subtitle` - Gallery subtitle

#### Footer
- `footer.madeWith` - Made with
- `footer.love` - Love
- `footer.forOurWedding` - For our wedding

#### Common
- `common.loading` - Loading text
- `common.close` - Close button
- `common.viewMore` - View more button
- `common.backToTop` - Back to top button

## 🔄 How to Update Existing Components

### Example: Timeline Component

**Before (hardcoded):**
```jsx
const Timeline = () => {
  return (
    <div>
      <h2>Wedding Timeline</h2>
      <p>Here's what to expect on our special day</p>
    </div>
  );
};
```

**After (with translations):**
```jsx
import { useTranslation } from 'react-i18next';

const Timeline = () => {
  const { t } = useTranslation();
  
  return (
    <div>
      <h2>{t('timeline.title')}</h2>
      <p>{t('timeline.subtitle')}</p>
    </div>
  );
};
```

## 🎯 Quick Update Steps for Each Component

1. **Import useTranslation hook**
2. **Replace hardcoded text with t('key')**
3. **Add corresponding keys to both language files**
4. **Test both languages**

## 📱 Language Switcher Usage

The language switcher is automatically included in:
- Desktop navigation (top right)
- Mobile navigation
- Remembers user's choice in localStorage
- Auto-detects browser language on first visit

## 🚀 Adding New Languages

1. Create new JSON file in `src/i18n/locales/` (e.g., `fr.json`)
2. Add language to `resources` in `src/i18n/index.js`
3. Add language option to `LanguageSwitcher.jsx`
4. Translate all keys in the new language file

## 💡 Best Practices

- **Consistent naming**: Use clear, hierarchical key names
- **Context matters**: Group related translations together
- **Fallbacks**: Always provide English as fallback
- **Testing**: Test all text in both languages
- **Length consideration**: Armenian text may be longer/shorter than English

## 🔧 Debugging Translation Issues

1. **Missing keys**: Check browser console for warnings
2. **Not updating**: Clear localStorage and refresh
3. **Wrong language**: Check language detection in browser settings
4. **Component not translating**: Ensure useTranslation hook is imported and used

## 📋 Component Update Checklist

- [ ] Import useTranslation hook
- [ ] Replace all hardcoded text with t('key')
- [ ] Add keys to en.json
- [ ] Add keys to hy.json
- [ ] Test component in both languages
- [ ] Verify text length/layout in both languages
- [ ] Check mobile responsiveness with longer text
