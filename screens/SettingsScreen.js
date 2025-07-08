import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          // Add Firebase signOut or context cleanup here
          Alert.alert("Logged Out", "You have been logged out.");
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Language Selection */}
      <TouchableOpacity
        style={styles.settingRow}
        onPress={() => navigation.navigate("LanguageSelection")}
      >
        <Ionicons name="language-outline" size={24} color="#4B5563" />
        <Text style={styles.settingText}>Language Preference</Text>
        <Feather name="chevron-right" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      {/* Notifications Toggle */}
      <View style={styles.settingRow}>
        <MaterialIcons name="notifications-none" size={24} color="#4B5563" />
        <Text style={styles.settingText}>Enable Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

      {/* Dark Mode Toggle */}
      <View style={styles.settingRow}>
        <Ionicons name="moon-outline" size={24} color="#4B5563" />
        <Text style={styles.settingText}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Help Center */}
      <TouchableOpacity style={styles.settingRow}>
        <Feather name="help-circle" size={24} color="#4B5563" />
        <Text style={styles.settingText}>Help & Support</Text>
        <Feather name="chevron-right" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      {/* About */}
      <TouchableOpacity style={styles.settingRow}>
        <Ionicons name="information-circle-outline" size={24} color="#4B5563" />
        <Text style={styles.settingText}>About App</Text>
        <Feather name="chevron-right" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity style={[styles.settingRow, { borderBottomWidth: 0 }]} onPress={handleLogout}>
        <MaterialIcons name="logout" size={24} color="#EF4444" />
        <Text style={[styles.settingText, { color: "#EF4444" }]}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, color: "#111827" },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: "#374151",
  },
});
