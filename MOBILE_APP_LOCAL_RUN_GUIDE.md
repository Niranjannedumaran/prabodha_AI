# MOBILE_APP_LOCAL_RUN_GUIDE

## Prerequisites
- Node.js 18+ (already used for install)
- Expo Go app on your phone (Android/iOS), **on the same Wi-Fi network** as this PC

## Run
```bash
cd mobile-app
npm install        # already done — 909 packages
npx expo start     # or: npm start
```

Metro is currently running at `http://localhost:8081` (shell session active).

## Connect from your phone
Scan this QR code with the **Expo Go** camera:

```
▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
█ ▄▄▄▄▄ █▄▄▄ ▀█▀█▄█ ▄▄▄▄▄ █
█ █   █ ██▄▀ █ ▀█▄█ █   █ █
█ █▄▄▄█ ██▀▄ ▄▄██▀█ █▄▄▄█ █
█▄▄▄▄▄▄▄█ ▀▄█ ▀ █ █▄▄▄▄▄▄▄█
█  ▀▄ ▀▄█▀▄▀█▄██ ▀▀▄█▀█▀▀▄█
█▄█▀▄  ▄█▄▄██▄█▄ ██▄▀▀▄▀▀ █
█ ▄█ ▀█▄▄█▄ █▀█▄▀▄ ▄ ▀█▀ ██
█ ▄▀  █▄▀▄ ██▀▄▀▄ ▀ ▄▀▄▀  █
█▄█▄██▄▄▄▀▄▄ ▄▄   ▄▄▄  ▄▀▄█
█ ▄▄▄▄▄ ██▀█▀▄ ▄█ █▄█ ███▄█
█ █   █ █ ▄▄▄▀ ▀ ▄▄  ▄ █  █
█ █▄▄▄█ █▀▄▄ ▀ █ █▄█▀▄█   █
█▄▄▄▄▄▄▄█▄█▄▄▄▄█▄▄▄█▄▄███▄█
```

URL: `exp://10.71.30.42:8081`

If the phone can't reach the PC (different network/VPN):
```bash
npx expo start --tunnel
```

## What you'll see
1. Splash → `/login` (name, email, academic stream) → stored in SecureStore.
2. Bottom tabs: **Home** (readiness/streak/XP/quick actions), **Learn** (stream switcher + modules), **Community** (conversation list → tap to open chat), **Growth** (skill-gap bars), **Profile** (identity + module menu + sign out).

## Emulator
- Android: Android Studio emulator + `npx expo start --android` (needs `adb` + Expo Go or dev build).
- iOS: macOS + Xcode simulator + `npx expo start --ios` (not available on this Windows machine).

## Validation already run
- `npm install` ✅ (Expo SDK 52, RN 0.76.9)
- `npx tsc --noEmit` ✅ clean
- `npx expo start` ✅ Metro serving on :8081
