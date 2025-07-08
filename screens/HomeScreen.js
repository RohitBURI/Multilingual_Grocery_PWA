import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  Share,
  Alert,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLanguage } from "../context/LanguageContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import HeaderWithDiscovery from "../navigation/HeaderWithDiscovery";

const mockTransliteration = {
  Hindi: {
    dal: "दाल", rice: "चावल", potato: "आलू", onion: "प्याज़", tomato: "टमाटर",
    sugar: "चीनी", salt: "नमक", oil: "तेल", wheat: "गेहूं", milk: "दूध", bread: "ब्रेड", tea: "चाय",
  },
  Telugu: {
    dal: "పప్పు", rice: "బియ్యం", potato: "ఆలుగడ్డ", onion: "ఉల్లిపాయ", tomato: "టమోటా",
    sugar: "చెక్కెర", salt: "ఉప్పు", oil: "నూనె", wheat: "గోధుమలు", milk: "పాలు", bread: "బ్రెడ్", tea: "చాయ్",
  },
  Marathi: {
    dal: "डाळ", rice: "तांदूळ", potato: "बटाटा", onion: "कांदा", tomato: "टोमॅटो",
    sugar: "साखर", salt: "मीठ", oil: "तेल", wheat: "गहू", milk: "दूध", bread: "ब्रेड", tea: "चहा",
  },
  Kannada: {
    dal: "ಬೇಳೆ", rice: "ಅಕ್ಕಿ", potato: "ಆಲೂಗಡ್ಡೆ", onion: "ಈರುಳ್ಳಿ", tomato: "ಟೊಮೇಟೊ",
    sugar: "ಸಕ್ಕರೆ", salt: "ಉಪ್ಪು", oil: "ಎಣ್ಣೆ", wheat: "ಗೋಧಿ", milk: "ಹಾಲು", bread: "ಬ್ರೆಡ್", tea: "ಚಹಾ",
  },
  Tamil: {
    dal: "பருப்பு", rice: "அரிசி", potato: "உருளைக்கிழங்கு", onion: "வெங்காயம்", tomato: "தக்காளி",
    sugar: "சர்க்கரை", salt: "உப்பு", oil: "எண்ணெய்", wheat: "கோதுமை", milk: "பால்", bread: "ரொட்டி", tea: "தேநீர்",
  },
  Bengali: {
    dal: "ডাল", rice: "চাল", potato: "আলু", onion: "পেঁয়াজ", tomato: "টমেটো",
    sugar: "চিনি", salt: "লবণ", oil: "তেল", wheat: "গম", milk: "দুধ", bread: "পাউরুটি", tea: "চা",
  },
  Gujarati: {
    dal: "દાળ", rice: "ચોખા", potato: "બટાકા", onion: "દુંગળી", tomato: "ટમેટા",
    sugar: "ખાંડ", salt: "મીઠું", oil: "તેલ", wheat: "ગહૂં", milk: "દૂધ", bread: "બ્રેડ", tea: "ચા",
  },
  English: {
    dal: "dal", rice: "rice", potato: "potato", onion: "onion", tomato: "tomato",
    sugar: "sugar", salt: "salt", oil: "oil", wheat: "wheat", milk: "milk", bread: "bread", tea: "tea",
  },
};

export default function HomeScreen() {
  const { inputLanguage, outputLanguage } = useLanguage();
  const [inputText, setInputText] = useState("");
  const [itemList, setItemList] = useState([]);
  const [translatedList, setTranslatedList] = useState([]);

  const handleAddItem = () => {
    if (!inputText.trim()) return;
    let finalText = inputText.trim().toLowerCase();
    const isEnglish = /^[a-zA-Z\s]+$/.test(finalText);
    if (isEnglish && mockTransliteration[inputLanguage]) {
      finalText = mockTransliteration[inputLanguage][finalText] || finalText;
    }
    if (itemList.includes(finalText)) {
      Alert.alert("Duplicate", "This item is already added.");
      setInputText("");
      return;
    }
    setItemList([...itemList, finalText]);
    setInputText("");
    Keyboard.dismiss();
  };

  const handleTranslate = () => {
    const inputDict = mockTransliteration[inputLanguage] || {};
    const reverseMap = {};
    Object.entries(inputDict).forEach(([eng, native]) => {
      reverseMap[native] = eng;
      reverseMap[eng] = eng;
    });
    const outputDict = mockTransliteration[outputLanguage] || {};
    const translated = itemList.map((item) => {
      const keyword = reverseMap[item.toLowerCase()] || item.toLowerCase();
      return outputDict[keyword] || item;
    });
    setTranslatedList(translated);
  };

  const handleSaveList = async () => {
    const timestamp = new Date().toLocaleString();
    const id = Date.now().toString();
    const newEntry = {
      id,
      timestamp,
      original: itemList,
      translated: translatedList,
    };
    const existing = await AsyncStorage.getItem("savedLists");
    const parsed = existing ? JSON.parse(existing) : [];
    const updated = [...parsed, newEntry];
    await AsyncStorage.setItem("savedLists", JSON.stringify(updated));
    Alert.alert("Saved", "Your grocery list has been saved.");
  };

  const handleShareList = async () => {
    const original = itemList.map((item, idx) => `${idx + 1}. ${item}`).join("\n");
    const translated = translatedList.map((item, idx) => `${idx + 1}. ${item}`).join("\n");
    const message = `📝 Original List:\n${original}\n\n🌐 Translated List:\n${translated}`;
    try {
      await Share.share({ message });
    } catch (e) {
      console.log("Share error:", e);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F3F4F6" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
          <HeaderWithDiscovery />
          <Text style={styles.header}>Enter Grocery Items</Text>
          <Text style={styles.subheader}>Input Language: {inputLanguage}</Text>

          <TextInput
            style={styles.input}
            placeholder={`Type in ${inputLanguage} or use English`}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleAddItem}
            returnKeyType="done"
          />

          <TouchableOpacity style={styles.voiceButton} disabled>
            <Text style={styles.voiceButtonText}>🎤 Voice Input (Coming Soon)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.imageButton} disabled>
            <Text style={styles.voiceButtonText}>📷 Image Input (Coming Soon)</Text>
          </TouchableOpacity>

          {itemList.length > 0 && (
            <>
              <Text style={styles.outputTitle}>📝 Items:</Text>
              {itemList.map((item, index) => (
                <Text key={index} style={styles.itemText}>
                  {index + 1}. {item}
                </Text>
              ))}
            </>
          )}

          <TouchableOpacity style={styles.translateButton} onPress={handleTranslate}>
            <Text style={styles.translateButtonText}>Translate to {outputLanguage}</Text>
          </TouchableOpacity>

          {translatedList.length > 0 && (
            <>
              <Text style={styles.outputTitle}>🌐 Translated Items ({outputLanguage}):</Text>
              {translatedList.map((item, index) => (
                <Text key={index} style={[styles.itemText, { color: "#2563EB" }]}>
                  {index + 1}. {item}
                </Text>
              ))}
            </>
          )}

          <TouchableOpacity style={styles.saveButton} onPress={handleSaveList}>
            <Text style={styles.translateButtonText}>Save List</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareButton} onPress={handleShareList}>
            <Text style={styles.translateButtonText}>Share List</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 24, fontWeight: "700", marginBottom: 10, color: "#1F2937" },
  subheader: { fontSize: 16, color: "#4B5563", marginBottom: 20 },
  input: {
    backgroundColor: "#FFFFFF", padding: 14, borderRadius: 6,
    borderWidth: 1, borderColor: "#D1D5DB", marginBottom: 20, fontSize: 16,
  },
  itemText: { fontSize: 16, paddingVertical: 6, color: "#111827" },
  translateButton: {
    backgroundColor: "#4B5563", paddingVertical: 12,
    paddingHorizontal: 20, borderRadius: 6, alignItems: "center", marginTop: 20,
  },
  saveButton: {
    backgroundColor: "#10B981", paddingVertical: 12,
    paddingHorizontal: 20, borderRadius: 6, alignItems: "center", marginTop: 20,
  },
  shareButton: {
    backgroundColor: "#3B82F6", paddingVertical: 12,
    paddingHorizontal: 20, borderRadius: 6, alignItems: "center", marginTop: 10,
  },
  translateButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  outputTitle: { marginTop: 30, fontSize: 18, fontWeight: "600", color: "#1F2937" },
  voiceButton: {
    backgroundColor: "#E5E7EB", paddingVertical: 12,
    paddingHorizontal: 16, borderRadius: 6, alignItems: "center", marginTop: 10,
  },
  imageButton: {
    backgroundColor: "#E5E7EB", paddingVertical: 12,
    paddingHorizontal: 16, borderRadius: 6, alignItems: "center", marginTop: 10,
  },
  voiceButtonText: { fontSize: 16, color: "#6B7280", fontWeight: "500" },
});
