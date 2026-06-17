# CareConnect661  
A cross‑platform React Native app (iOS, Android, Web) designed to help users manage accessibility preferences, explore features, and personalize their experience through a clean, modern UI.

---

## 🚀 Tech Stack
- **React Native**
- **Expo**
- **React Navigation (Stack + Tabs)**
- **Zustand** for global state
- **TypeScript**
- **Expo Router (Web support via NavigationContainer)**

---

## 📱 App Structure

### **1. Onboarding Flow**
Located in `src/screens/onboarding/`:
- `OnboardingWelcome`
- `OnboardingAccessibility`
- `OnboardingFinish`

Users complete onboarding → then move to Login.

### **2. Authentication**
- `LoginScreen.tsx`  
  - Validates email + password  
  - Uses Zustand `login()`  
  - On success → `navigation.replace('MainTabs')`

### **3. Main App (Tabs)**
Defined in `src/navigation/MainTabs.tsx`:
- **Home**
- **Explore**
- **Profile**

### **4. Additional Screens**
- Settings
- Notifications
- Edit Profile

---

## 🧭 Navigation Overview

Stack Navigator
│
├── OnboardingWelcome
├── OnboardingAccessibility
├── OnboardingFinish
├── Login
├── MainTabs  ← contains Home, Explore, Profile
├── Settings
├── Notifications
└── EditProfile


### Important:
`Home` is **not** a stack route.  
It lives **inside MainTabs**.

So navigation must use:


navigation.replace('MainTabs');


or

navigation.navigate('MainTabs', { screen: 'Home' });

🔐 Authentication (Zustand)
useAppState() exposes:

login(email, password) → boolean
logout()
user

Demo mode accepts any email + password ≥ 6 characters.

🛠️ Running the App

Install dependencies
- npm install

Start the app
- npm run start

Run on iOS
- npm run ios

Run on Android
- npm run android

Run on Web
- npm run web


🧩 Current Status (June 2026)
Navigation bug fixed (navigate('Home') → replace('MainTabs'))

- Login flow fully functional

- Onboarding → Login → Tabs works on iOS, Android, Web

- All screens load without errors

- Ready for teammate development

📌 Next Steps (Optional Enhancements)
- Add persistent login (AsyncStorage)

- Add logout button in Profile

- Add avatar upload

- Add tab bar badges

- Add settings list UI

👥 Contributors
- Rich Galero
- Angel Guanlao
- Roynick Royer

Additional contributors welcome