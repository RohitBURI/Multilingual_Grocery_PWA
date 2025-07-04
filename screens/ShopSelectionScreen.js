import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from "react-native";
import { useDiscovery } from "../context/DiscoveryContext";
import { useNavigation, useRoute } from "@react-navigation/native";

const dummyShops = [
  { id: "1", name: "Ramu Kirana", language: "Telugu", distance: 80 },
  { id: "2", name: "Anand Groceries", language: "Hindi", distance: 400 },
  { id: "3", name: "Kiran Mart", language: "English", distance: 120 },
  { id: "4", name: "Lakshmi Stores", language: "Telugu", distance: 490 },
  { id: "5", name: "Bharat Bhandar", language: "Hindi", distance: 90 },
];

export default function ShopSelectionScreen() {
  const { vicinity, useLocationToggle } = useDiscovery();
  const navigation = useNavigation();
  const route = useRoute();
  const { translatedList } = route.params || {};
  const [userLocation, setUserLocation] = useState("");
  const [filteredShops, setFilteredShops] = useState([]);

  useEffect(() => {
    if (useLocationToggle) {
      // Use device-based location (simulate for now)
      const nearby = dummyShops.filter((shop) => shop.distance <= vicinity);
      setFilteredShops(nearby);
    } else if (userLocation !== "") {
      // Manually entered location simulation
      const nearby = dummyShops.filter((shop) => shop.name.toLowerCase().includes(userLocation.toLowerCase()));
      setFilteredShops(nearby);
    } else {
      setFilteredShops([]);
    }
  }, [vicinity, useLocationToggle, userLocation]);

  const handleShopSelect = (shop) => {
    Alert.alert("Shop Selected", `You selected ${shop.name} (${shop.language})`);
    // Here you can navigate to a new screen like OrderSummary if needed
  };

  const handleAddShop = () => {
    Alert.prompt("Add New Shop", "Enter the name of the new shop:", (text) => {
      if (text.trim().length > 0) {
        const newShop = {
          id: Date.now().toString(),
          name: text,
          language: "English", // Default for now
          distance: 0,
        };
        setFilteredShops([...filteredShops, newShop]);
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Select a Shop</Text>

      {!useLocationToggle && (
        <TextInput
          placeholder="Enter your location"
          value={userLocation}
          onChangeText={setUserLocation}
          style={styles.input}
        />
      )}

      {filteredShops.length === 0 ? (
        <Text style={styles.empty}>No shops found in {vicinity}m</Text>
      ) : (
        <FlatList
          data={filteredShops}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.shopItem} onPress={() => handleShopSelect(item)}>
              <Text style={styles.shopName}>{item.name}</Text>
              <Text style={styles.shopLang}>🗣️ {item.language} • 📍 {item.distance}m</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity style={styles.addButton} onPress={handleAddShop}>
        <Text style={styles.addButtonText}>➕ Add Shop Manually</Text>
      </TouchableOpacity>
    </View>
  );
}
