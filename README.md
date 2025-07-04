# 🛒 Multilingual Grocery List App

A React Native mobile app that allows users to create grocery lists in their preferred language (input), automatically transliterates them, 
and translates the list into the shopkeeper’s preferred language (output). The app supports voice input (coming soon), image input (coming soon),
and location-based shop discovery.

 Installation

> **Requirements:**
- Node.js >= 18.x
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android/iOS device or simulator

 ## Libraries used:
react-navigation
@react-native-async-storage/async-storage
expo-location, expo-share, expo-clipboard
react-native-vector-icons, expo-font

##  Clone the repository:
# bash
git clone https://github.com/your-username/grocery-multilingual-app.git
1.cd grocery-multilingual-app
2. npm instal 
  or
 yarn install
3.npx expo start
4.Scan the QR code using Expo Go mobile app

## Usage
** Step-by-step:
Launch the app to see the Splash screen
Select your Input & Output Languages on the Language Selection screen
Functionality details:
If the toggle is ON:
The app should detect the user’s location.
Set the output language automatically based on regional language (e.g., Marathi in Maharashtra).
User should still manually select input language.
Button label should dynamically change (e.g., to “Output Selected”).
If the user tries to proceed without selecting input language, prompt them.
If the toggle is OFF:
User should be able to select both input and output languages manually.
After languages selected it proceed to homescreen
On the Home Screen:
Type grocery items (in English or your language)
Press Enter to add each item
Tap “Translate” to convert list into output language
Use buttons to Save or Share your list
Go to Saved Lists Tab to view previously saved entries
Tap the Language icon in the header to update your language preferences
Discovery header shows shopkeepers within 100m/500m range (toggleable) just range no functionality implemented for shops
Still lot of progress is there to do.
