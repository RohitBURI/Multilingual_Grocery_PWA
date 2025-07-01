import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  Keyboard,
  Platform,
} from "react-native";
import { useLanguage } from "../context/LanguageContext";

export default function InputOnlyScreen() {
  const { inputLanguage } = useLanguage(); 
  const [inputText, setInputText] = useState("");
  const [items, setItems] = useState([]);

  const handleSubmit = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    
    setItems([...items, trimmed]);
    setInputText("");
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Type Grocery Item</Text>
      <Text style={styles.languageText}>
        Input Language: <Text style={styles.highlight}>{inputLanguage}</Text>
      </Text>

      <TextInput
        style={styles.input}
        placeholder={`Type item in ${inputLanguage}`}
        value={inputText}
        onChangeText={setInputText}
        onSubmitEditing={handleSubmit}
        returnKeyType={Platform.OS === "ios" ? "done" : "next"}
      />

      <FlatList
        data={items}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Text style={styles.listItem}>{index + 1}. {item}</Text>
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
    paddingTop: 60,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
    color: "#111827",
  },
  languageText: {
    fontSize: 16,
    color: "#4B5563",
    marginBottom: 20,
  },
  highlight: {
    fontWeight: "600",
    color: "#1D4ED8",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  list: {
    marginTop: 30,
  },
  listItem: {
    fontSize: 16,
    marginBottom: 8,
    color: "#1F2937",
  },
});
