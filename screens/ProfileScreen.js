import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";

export default function ProfileScreen() {
  // Dummy user data (replace with Firebase or Context data)
  const user = {
    name: "Buri Rohit",
    email: "rohit@example.com",
    avatar: null, // use a local image or fetch from Firebase
  };

  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "Profile editing coming soon.");
  };

  const handleChangePassword = () => {
    Alert.alert("Change Password", "Password reset feature coming soon.");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => {} },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileBox}>
        {user.avatar ? (
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>
              {user.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}

        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.optionList}>
        <TouchableOpacity style={styles.optionRow} onPress={handleEditProfile}>
          <Feather name="edit" size={22} color="#4B5563" />
          <Text style={styles.optionText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow} onPress={handleChangePassword}>
          <MaterialIcons name="lock-outline" size={22} color="#4B5563" />
          <Text style={styles.optionText}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}>
          <Ionicons name="settings-outline" size={22} color="#4B5563" />
          <Text style={styles.optionText}>Account Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionRow, { borderBottomWidth: 0 }]}
          onPress={handleLogout}
        >
          <MaterialIcons name="logout" size={22} color="#EF4444" />
          <Text style={[styles.optionText, { color: "#EF4444" }]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
  },
  profileBox: {
    alignItems: "center",
    marginVertical: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarInitials: {
    fontSize: 32,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: "#6B7280",
  },
  optionList: {
    marginTop: 20,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },
  optionText: {
    marginLeft: 14,
    fontSize: 16,
    color: "#374151",
  },
});
