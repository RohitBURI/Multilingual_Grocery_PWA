import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
  Alert,
} from "react-native";
import * as Location from "expo-location";
import { useLanguage } from "../context/LanguageContext";
import { useNavigation } from "@react-navigation/native";

export default function LanguageSelectionScreen() {
  const [selectedInput, setSelectedInput] = useState("Hindi");
  const [selectedOutput, setSelectedOutput] = useState("English");
  const [locationDetection, setLocationDetection] = useState(false);
  const [outputLocked, setOutputLocked] = useState(false);
  const { setInputLanguage, setOutputLanguage } = useLanguage();
  const navigation = useNavigation();

  const languages = [
    { english: "Hindi", native: "हिंदी", code: "hi" },
    { english: "English", native: "Eng", code: "en" },
    { english: "Telugu", native: "తెలుగు", code: "te" },
    { english: "Tamil", native: "தமிழ்", code: "ta" },
    { english: "Kannada", native: "ಕನ್ನಡ", code: "kn" },
    { english: "Gujarati", native: "ગુજરાતી", code: "gu" },
    { english: "Bengali", native: "বাংলা", code: "bn" },
    { english: "Marathi", native: "मराठी", code: "mr" },
  ];

  const stateToLanguage = {
    "Uttar Pradesh": "Hindi",
    Bihar: "Hindi",
    "Madhya Pradesh": "Hindi",
    Rajasthan: "Hindi",
    Haryana: "Hindi",
    "Himachal Pradesh": "Hindi",
    Jharkhand: "Hindi",
    Chhattisgarh: "Hindi",
    Uttarakhand: "Hindi",
    Delhi: "Hindi",
    "Tamil Nadu": "Tamil",
    Karnataka: "Kannada",
    "Andhra Pradesh": "Telugu",
    Telangana: "Telugu",
    Kerala: "English",
    Maharashtra: "Marathi",
    Gujarat: "Gujarati",
    Goa: "English",
    "West Bengal": "Bengali",
    Odisha: "English",
    Assam: "English",
    Manipur: "English",
    Meghalaya: "English",
    Mizoram: "English",
    Nagaland: "English",
    Sikkim: "English",
    Tripura: "Bengali",
    "Arunachal Pradesh": "English",
    Puducherry: "Tamil",
    Chandigarh: "Hindi",
    "Dadra and Nagar Haveli and Daman and Diu": "Gujarati",
    Lakshadweep: "English",
    "Andaman and Nicobar Islands": "English",
    Ladakh: "Hindi",
    "Jammu and Kashmir": "Hindi",
    Punjab: "English",
  };

  const detectLocationLanguage = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required.");
        setLocationDetection(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Lowest,
        maximumAge: 5000,
      });

      const [reverseGeocode] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      const state = reverseGeocode?.region;
      if (state && stateToLanguage[state]) {
        setSelectedOutput(stateToLanguage[state]);
        setOutputLocked(true);
        Alert.alert(
          "Location Detected",
          `Based on your location in ${state}, we have set ${stateToLanguage[state]} as your output language.`,
          [{ text: "OK" }]
        );
      } else {
        Alert.alert("Info", `We could not map your region (${state}) to a language.`);
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to detect location. Please try again.");
    }
  };

  const handleLocationToggle = (value) => {
    setLocationDetection(value);
    if (value) {
      detectLocationLanguage();
    } else {
      setOutputLocked(false);
    }
  };

  const LanguageCard = ({ language }) => {
    const isInputSelected = selectedInput === language.english;
    const isOutputSelected = selectedOutput === language.english;
    return (
      <View style={[styles.languageCard, { backgroundColor: "#f8f9fb" }]}> 
        <View style={styles.languageHeader}>
          <Text style={styles.englishName}>{language.english}</Text>
          <Text style={styles.nativeName}>{language.native}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, isInputSelected ? styles.selectedButton : styles.unselectedButton]}
          onPress={() => setSelectedInput(language.english)}
        >
          <Text style={[styles.buttonText, isInputSelected ? styles.selectedButtonText : styles.unselectedButtonText]}>
            {isInputSelected ? "Input Selected" : "Set as Input"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isOutputSelected ? styles.selectedButton : styles.unselectedButton]}
          onPress={() => {
            if (!outputLocked) setSelectedOutput(language.english);
          }}
          disabled={outputLocked}
        >
          <Text style={[styles.buttonText, isOutputSelected ? styles.selectedButtonText : styles.unselectedButtonText]}>
            {isOutputSelected ? "Output Selected" : "Set as Output"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const handleContinue = () => {
    if (!selectedInput) {
      Alert.alert("Missing Input", "Please select an input language before continuing.");
      return;
    }
    setInputLanguage(selectedInput);
    setOutputLanguage(selectedOutput);
    navigation.navigate("SelectedLanguage");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Choose Your{"\n"}Languages</Text>
          <Text style={styles.subtitle}>
            Select your preferred input and output{"\n"}
            languages for translation.
          </Text>
        </View>

        <View style={styles.languageGrid}>
          {languages.map((language, index) => (
            <LanguageCard key={index} language={language} />
          ))}
        </View>

        <View style={styles.toggleContainer}>
          <View style={styles.toggleContent}>
            <Text style={styles.toggleTitle}>Location-Based</Text>
            <Text style={styles.toggleSubtitle}>Language Detection</Text>
          </View>
          <Switch
            value={locationDetection}
            onValueChange={handleLocationToggle}
            trackColor={{ false: "#D1D5DB", true: "#4B5563" }}
            thumbColor={locationDetection ? "#FFFFFF" : "#FFFFFF"}
            ios_backgroundColor="#D1D5DB"
          />
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continue to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    lineHeight: 36,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
  languageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  languageCard: {
    width: "48%",
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#9CA3AF",
    padding: 16,
    marginBottom: 16,
  },
  languageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  englishName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  nativeName: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  button: {
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 8,
    marginBottom: 8,
    borderWidth: 1,
    alignItems: "center",
  },
  selectedButton: {
    backgroundColor: "#4B5563",
    borderColor: "#4B5563",
  },
  unselectedButton: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D1D5DB",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  selectedButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  unselectedButtonText: {
    color: "#6B7280",
  },
  toggleContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  toggleContent: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  toggleSubtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  continueButton: {
    backgroundColor: "#4B5563",
    borderRadius: 6,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 24,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
