import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLanguage } from "../context/LanguageContext";
import { useNavigation } from "@react-navigation/native";

export default function SelectedLanguageScreen() {
  const { inputLanguage, outputLanguage } = useLanguage();
  const navigation = useNavigation();

  const handleProceed = () => {
    navigation.navigate("MainTabs");

  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selected Languages</Text>

      <View style={styles.languageBox}>
        <Text style={styles.label}>Input Language:</Text>
        <Text style={styles.value}>{inputLanguage}</Text>
      </View>

      <View style={styles.languageBox}>
        <Text style={styles.label}>Output Language:</Text>
        <Text style={styles.value}>{outputLanguage}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleProceed}>
        <Text style={styles.buttonText}>Proceed</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 40,
    color: "#1F2937",
  },
  languageBox: {
    marginBottom: 20,
    alignItems: "center",
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4B5563",
  },
  value: {
    fontSize: 20,
    fontWeight: "500",
    color: "#111827",
  },
  button: {
    marginTop: 40,
    backgroundColor: "#4B5563",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
