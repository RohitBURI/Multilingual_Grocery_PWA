import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SavedListScreen() {
  const [savedLists, setSavedLists] = useState([]);

  useEffect(() => {
    loadSavedLists();
  }, []);

  const loadSavedLists = async () => {
    try {
      const data = await AsyncStorage.getItem('savedLists');
      if (data) {
        setSavedLists(JSON.parse(data));
      }
    } catch (e) {
      console.log('Load error:', e);
    }
  };

  const handleClearAll = async () => {
    Alert.alert("Clear All Lists?", "This will remove all saved grocery lists.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem('savedLists');
          setSavedLists([]);
        },
      },
    ]);
  };

  const handleDeleteOne = async (id) => {
    const updated = savedLists.filter((list) => list.id !== id);
    await AsyncStorage.setItem('savedLists', JSON.stringify(updated));
    setSavedLists(updated);
  };
   const renderList = ({ item }) => (
  <View style={styles.listItem}>
    <Text style={styles.timestamp}>Saved on: {item.timestamp}</Text>

    <Text style={styles.sectionTitle}>📝 Original List:</Text>
    {(item.original || []).map((itm, idx) => (
      <Text key={`o-${idx}`} style={styles.itemText}>{idx + 1}. {itm}</Text>
    ))}

    <Text style={styles.sectionTitle}>🌐 Translated List:</Text>
    {(item.translated || []).map((itm, idx) => (
      <Text key={`t-${idx}`} style={[styles.itemText, { color: "#2563EB" }]}>
        {idx + 1}. {itm}
      </Text>
    ))}

    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => handleDeleteOne(item.id)}
    >
      <Text style={styles.deleteButtonText}>Delete</Text>
    </TouchableOpacity>
  </View>
);

   
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saved Grocery Lists</Text>

      {savedLists.length === 0 ? (
        <Text style={styles.emptyText}>No saved lists found.</Text>
      ) : (
        <>
          <TouchableOpacity style={styles.clearAllButton} onPress={handleClearAll}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>

          <FlatList
            data={savedLists}
            renderItem={renderList}
            keyExtractor={(item) => item.id}
          />
        </>
      )}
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
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
  },
  listItem: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 8,
    marginBottom: 15,
    borderColor: "#D1D5DB",
    borderWidth: 1,
  },
  timestamp: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    fontWeight: "500",
  },
  itemText: {
    fontSize: 16,
    color: "#111827",
    paddingVertical: 2,
  },
  deleteButton: {
    backgroundColor: "#EF4444",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginTop: 10,
    alignSelf: 'flex-end',
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 16,
    color: "#9CA3AF",
    textAlign: 'center',
    marginTop: 50,
  },
  clearAllButton: {
    backgroundColor: "#FBBF24",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
    alignSelf: 'flex-end',
  },
  clearAllText: {
    color: "#1F2937",
    fontWeight: "600",
  },
  sectionTitle: {
  marginTop: 10,
  fontWeight: "600",
  fontSize: 16,
  color: "#111827",
},

});
