import * as ImagePicker from "expo-image-picker";

import { loadInventoryItems, saveInventoryItems } from "@/storage/inventoryStorage";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function InventoryCreateScreen() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [qty, setQty] = useState("1");
  const [zone, setZone] = useState("A");
  const [unitPrice, setUnitPrice] = useState("0");
  const [imageUri, setImageUri] = useState<string | null>(null);

  const inputBg = useMemo(() => theme.icon + "22", [theme.icon]);

  const pickImage = async () => {
    const res = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!res.granted) return Alert.alert("Permission", "Gallery permission is required.");

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const res = await ImagePicker.requestCameraPermissionsAsync();
    if (!res.granted) return Alert.alert("Permission", "Camera permission is required.");

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const save = async () => {
    const n = name.trim();
    const s = sku.trim();
    const q = Number(qty);
    const p = Number(unitPrice);

    if (!n) return Alert.alert("Validation", "Please enter item name.");
    if (!s) return Alert.alert("Validation", "Please enter SKU.");
    if (!Number.isFinite(p) || p < 0)
      return Alert.alert("Validation", "Unit price must be 0 or more.");
    if (!Number.isFinite(q) || q < 0)
      return Alert.alert("Validation", "Quantity must be 0 or more.");

    try {
      const current = await loadInventoryItems();
      const newItem = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: n,
        sku: s,
        unitPrice: p,
        qty: q,
        zone: zone.trim() || "A",
        imageUri,
      };

      await saveInventoryItems([newItem, ...current]);
      Alert.alert("Saved", "Inventory item created.");
      goInventory();
    } catch {
      Alert.alert("Error", "Failed to save item to local storage.");
    }
  };

  const goInventory = () => router.replace("/(drawer)/inventory");

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.icon + "22" }]}>
        <Pressable
          onPress={() => goInventory()}
          hitSlop={10}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, padding: 6 }]}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
          New product
        </Text>

        <View style={styles.headerRight}>
          <Pressable
            onPress={save}
            hitSlop={10}
            style={({ pressed }) => [
              styles.savePill,
              { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={{ color: "#fff", fontWeight: "900" }}>Save</Text>
          </Pressable>

          <Pressable
            onPress={() => goInventory()}
            hitSlop={10}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, padding: 6 }]}
          >
            <Ionicons name="close" size={22} color={theme.text} />
          </Pressable>
        </View>
      </View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { borderColor: theme.icon + "22", backgroundColor: theme.background }]}>
          <Text style={[styles.label, { color: theme.text }]}>Image</Text>

          <View style={[styles.imageBox, { borderColor: theme.icon + "33", backgroundColor: inputBg }]}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.preview} />
            ) : (
              <Text style={{ color: theme.icon, fontWeight: "800" }}>No image selected</Text>
            )}
          </View>

          <View style={{ flexDirection: "row", gap: 12, marginTop: 10 }}>
            <Pressable
              onPress={pickImage}
              style={({ pressed }) => [
                styles.secondaryBtn,
                { borderColor: theme.icon + "33", opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.secondaryText, { color: theme.text }]}>Upload</Text>
            </Pressable>

            <Pressable
              onPress={takePhoto}
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.primaryText, { color: "#fff" }]}>Camera</Text>
            </Pressable>
          </View>

          <Text style={[styles.label, { color: theme.text }]}>Item name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. Coca Cola 330ml"
            placeholderTextColor={theme.icon}
            style={[
              styles.input,
              { color: theme.text, backgroundColor: inputBg, borderColor: theme.icon + "33" },
            ]}
          />

          <Text style={[styles.label, { color: theme.text }]}>SKU</Text>
          <TextInput
            value={sku}
            onChangeText={setSku}
            placeholder="e.g. COKE-330"
            placeholderTextColor={theme.icon}
            autoCapitalize="characters"
            style={[
              styles.input,
              { color: theme.text, backgroundColor: inputBg, borderColor: theme.icon + "33" },
            ]}
          />

          <View style={{ flexDirection: "row", gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: theme.text }]}>Unit price</Text>
              <TextInput
                value={unitPrice}
                onChangeText={setUnitPrice}
                placeholder="0"
                placeholderTextColor={theme.icon}
                keyboardType="decimal-pad"
                style={[
                  styles.input,
                  { color: theme.text, backgroundColor: inputBg, borderColor: theme.icon + "33" },
                ]}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[styles.label, { color: theme.text }]}>Quantity</Text>
              <TextInput
                value={qty}
                onChangeText={setQty}
                placeholder="0"
                placeholderTextColor={theme.icon}
                keyboardType="number-pad"
                style={[
                  styles.input,
                  { color: theme.text, backgroundColor: inputBg, borderColor: theme.icon + "33" },
                ]}
              />
            </View>
          </View>

          <Text style={[styles.label, { color: theme.text }]}>Zone</Text>
          <TextInput
            value={zone}
            onChangeText={setZone}
            placeholder="e.g. A"
            placeholderTextColor={theme.icon}
            style={[
              styles.input,
              { color: theme.text, backgroundColor: inputBg, borderColor: theme.icon + "33" },
            ]}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
  },
  headerTitle: { flex: 1, textAlign: "center", fontSize: 16, fontWeight: "900" },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  savePill: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  container: { padding: 16, paddingBottom: 28 },

  card: { borderRadius: 16, borderWidth: 1, padding: 14 },

  label: { marginTop: 10, marginBottom: 6, fontSize: 13, fontWeight: "800" },
  input: { height: 46, borderRadius: 12, paddingHorizontal: 12, borderWidth: 1 },

  actions: { flexDirection: "row", marginTop: 16 },

  secondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { fontSize: 14, fontWeight: "900" },

  primaryBtn: { flex: 1, height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  primaryText: { fontSize: 14, fontWeight: "900" },

  imageBox: {
    height: 140,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  preview: { width: "100%", height: "100%" },
});
