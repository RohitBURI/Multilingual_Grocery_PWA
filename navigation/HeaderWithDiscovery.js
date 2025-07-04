import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function HeaderWithDiscovery() {
  const [vicinity, setVicinity] = useState(100);
  const navigation = useNavigation();

  const handleDiscoveryClick = () => {
    const newVicinity = vicinity === 100 ? 500 : 100;
    setVicinity(newVicinity);

    Alert.alert(
      "Discovery Updated",
      `Now showing shopkeepers in ${newVicinity}m vicinity.`
    );
  };

  const handleLanguageClick = () => {
    navigation.navigate("LanguageSelection");
  };

  return (
    <View style={styles.headerContainer}>
      
      <TouchableOpacity style={styles.discoveryBox} onPress={handleDiscoveryClick}>
        <Text style={styles.discoveryText}>
          Discovery: Shopkeepers within {vicinity}m
        </Text>
        <Text style={styles.clickText}>
          (Click to see broader vicinity)
        </Text>
      </TouchableOpacity>

      <View style={styles.iconsRow}>
        {/* Removed Home & Notifications icons as requested */}
        <Text style={styles.logoText}>🛒 AppLogo</Text>
        <TouchableOpacity onPress={handleLanguageClick}>
          <Ionicons name="language-outline" size={28} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <View style={styles.adSection}>
        <Text style={styles.adText}>Ad Space</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#F9FAFB",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },
  discoveryBox: {
    marginBottom: 12,
  },
  discoveryText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  clickText: {
    fontSize: 13,
    color: "green",
    marginTop: 4,
  },
  iconsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  logoText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4B5563",
  },
  adSection: {
    height: 60,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  adText: {
    color: "#6B7280",
  },
});
