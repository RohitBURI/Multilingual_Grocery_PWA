# 🍎 Multilingual Grocery List App

A **React Native mobile app** that helps users create grocery lists in their **preferred language** and automatically **translates** them into the shopkeeper’s **preferred language**.
The app supports **language selection**, **text input**, and basic UI for **location-based shop discovery**.

> 🗭 *Voice input* and *image input (OCR)* features are planned and coming soon!

---

## 🚀 Installation

### 📆 Requirements:

* **Node.js** >= 18.x
* **npm** or **yarn**
* **Expo CLI** (`npm install -g expo-cli`)
* Android/iOS device or emulator

### 🔧 Libraries Used:

* `react-navigation`
* `@react-native-async-storage/async-storage`
* `expo-location`, `expo-share`, `expo-clipboard`
* `react-native-vector-icons`, `expo-font`

---

### 📅 Clone & Run the App

```bash
git clone https://github.com/your-username/grocery-multilingual-app.git
cd grocery-multilingual-app
npm install   # or yarn install
npx expo start
```

📱 Scan the QR code using the **Expo Go** mobile app.

---

## 📲 Usage – Step by Step

### 📂 **Splash Screen**

* This is the **first screen** users see.
* It shows the **app logo** while the app is loading.
* Once all resources are loaded, it **automatically navigates** to the next screen.
* The duration depends on how fast the app loads.
* Commonly referred to as the **"app launching screen"**.

---

### 🟡 **Language Selection Screen**

* **Toggle ON (Location-Based):**

  * Detects your location
  * Auto-sets **output language** (e.g., Marathi in Maharashtra)
  * You manually select the **input language**
  * Button label changes dynamically (e.g., "Output Selected")
  * Prompts you if you try to proceed without selecting **input language**

* **Toggle OFF (Manual Selection):**

  * You select both **input** and **output languages** manually

➡️ After selection, app navigates to the **Home Screen**

---

### 🏠 **Home Screen Features**

* Type grocery items in your preferred language or English
* Press **Enter** to add each item
* Tap **“Translate”** to convert the list to the shopkeeper's language
* **Save** or **Share** your translated list
* Navigate to the **Saved Lists tab** to view previous entries
* Tap the **Language icon** in the header to change language settings

---

### 🔍 **Discovery Header (Early Preview)**

* Displays nearby shopkeeper range options (100m / 500m toggle)
* *Note:* Actual shop functionality is not yet implemented

---

## 📇 Work in Progress

* Voice input (speech-to-text)
* Image input using Tesseract.js (OCR)
* Shop discovery & integration
* Persistent local storage
* Still lot of work is there to do
