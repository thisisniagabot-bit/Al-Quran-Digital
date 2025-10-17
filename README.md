# Qara'a - Islamic Quran Learning Mobile App

A beautiful, feature-rich mobile application for reading and learning the Holy Quran, inspired by the original Qara'a app. Built with Expo (React Native), FastAPI, and MongoDB.

## Features

### Core Features
- **Quran Reading**: Browse and read all 114 Surahs with beautiful Arabic typography
- **Audio Playback**: Listen to Quran recitation by Sheikh Alafasy for each Ayah
- **Prayer Times**: Automatic prayer time calculation based on your location
- **Qibla Direction**: Find the direction to Kaaba from anywhere in the world
- **AI Pronunciation Check**: Mock feature for checking Quran recitation (demo)

### Additional Features
- **Search**: Search Surahs by name or number
- **Bookmarks**: Save your reading progress (backend ready)
- **User Preferences**: Store last read position and settings
- **Hijri Calendar**: View current Hijri date
- **Beautiful UI**: Dark theme with Islamic design elements

## Tech Stack

### Frontend
- **Framework**: Expo (React Native) with expo-router
- **Navigation**: React Navigation with bottom tabs
- **State Management**: React Hooks + AsyncStorage
- **APIs**: 
  - Quran API: api.alquran.cloud
  - Prayer Times: api.aladhan.com
- **Location**: expo-location
- **Audio**: expo-av

### Backend
- **Framework**: FastAPI (Python)
- **Database**: MongoDB with Motor (async driver)
- **APIs**: REST API with /api prefix

## API Endpoints

### Backend APIs

#### User Preferences
- `GET /api/preferences` - Get user preferences (creates default if not exists)
- `PUT /api/preferences` - Update user preferences

#### Bookmarks
- `GET /api/bookmarks` - Get all bookmarks
- `POST /api/bookmarks` - Create a bookmark
- `DELETE /api/bookmarks/{bookmark_id}` - Delete a bookmark

### External APIs
- **Quran Text**: https://api.alquran.cloud/v1/surah/{id}
- **Quran Audio**: https://api.alquran.cloud/v1/surah/{id}/ar.alafasy
- **Prayer Times**: https://api.aladhan.com/v1/timings

## Useful Commands

Restart frontend:
```
sudo supervisorctl restart expo
```

Restart backend:
```
sudo supervisorctl restart backend
```

## Testing

All backend endpoints have been tested successfully:
- ✅ User preferences (GET/PUT)
- ✅ Bookmarks (POST/GET/DELETE)
- ✅ Data persistence in MongoDB

Frontend has been visually verified:
- ✅ All screens render correctly
- ✅ Navigation works properly
- ✅ API integrations functional
- ✅ Responsive design on mobile viewport

---

**Built with ❤️ for the Muslim community**
