import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { loadInventoryItems } from "@/storage/inventoryStorage";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";

type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  unitPrice: number;
  qty: number;
  zone: string;
  imageUri?: string | null;
};

export default function InventoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const [loading, setLoading] = useState(true);
  const [item, setItem] = useState<InventoryItem | null>(null);

  const goInventory = () => router.replace("/(drawer)/inventory");

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const list = await loadInventoryItems();
        const found = list.find((x: any) => String(x.id) === String(id)) ?? null;
        if (alive) setItem(found as any);
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [id]);

  const imageUrl = useMemo(() => {
    if (item?.imageUri) return item.imageUri;
    if (item?.id) return `https://picsum.photos/seed/${item.id}/900/700`;
    return `https://picsum.photos/900/700`;
  }, [item]);

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { borderBottomColor: theme.icon + "22" }]}>
          <Pressable onPress={goInventory} hitSlop={10} style={{ padding: 6 }}>
            <Ionicons name="chevron-back" size={24} color={theme.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Product</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator />
        </View>
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { borderBottomColor: theme.icon + "22" }]}>
          <Pressable onPress={goInventory} hitSlop={10} style={{ padding: 6 }}>
            <Ionicons name="chevron-back" size={24} color={theme.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Product</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
          <Text style={{ color: theme.text, fontWeight: "900", fontSize: 16 }}>Not found</Text>
          <Text style={{ color: theme.icon, fontWeight: "700", marginTop: 6, textAlign: "center" }}>
            This product doesn’t exist in local storage.
          </Text>

          <Pressable
            onPress={goInventory}
            style={({ pressed }) => [
              styles.primaryBtn,
              { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1, marginTop: 14 },
            ]}
          >
            <Text style={[styles.primaryText]}>Back to Inventory</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.icon + "22" }]}>
        <Pressable onPress={goInventory} hitSlop={10} style={{ padding: 6 }}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>

        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
          Product detail
        </Text>

        <Pressable onPress={goInventory} hitSlop={10} style={{ padding: 6 }}>
          <Ionicons name="close" size={22} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { borderColor: theme.icon + "22", backgroundColor: theme.background }]}>
          <Image source={{ uri: imageUrl }} style={styles.hero} />

          <View style={{ padding: 14 }}>
            <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
            <Text style={[styles.sub, { color: theme.icon }]}>{item.sku}</Text>

            <View style={[styles.row, { borderColor: theme.icon + "22" }]}>
              <Info label="Unit price" value={`$${item.unitPrice}`} theme={theme} />
              <Info label="Quantity" value={`${item.qty}`} theme={theme} />
            </View>

            <View style={[styles.row, { borderColor: theme.icon + "22" }]}>
              <Info label="Zone" value={item.zone} theme={theme} />
              <Info label="Total value" value={`$${(item.unitPrice * item.qty).toFixed(2)}`} theme={theme} />
            </View>

            <Pressable
              onPress={goInventory}
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1, marginTop: 16 },
              ]}
            >
              <Text style={[styles.primaryText, { color: theme.background }]}>Back to Inventory</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({
  label,
  value,
  theme,
}: {
  label: string;
  value: string;
  theme: any;
}) {
  return (
    <View style={{ flex: 1, paddingVertical: 10 }}>
      <Text style={{ color: theme.icon, fontWeight: "800", fontSize: 12 }}>{label}</Text>
      <Text style={{ color: theme.text, fontWeight: "900", marginTop: 4 }}>{value}</Text>
    </View>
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

  container: { padding: 16, paddingBottom: 28 },

  card: { borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  hero: { width: "100%", height: 220 },

  name: { fontSize: 20, fontWeight: "900" },
  sub: { marginTop: 4, fontSize: 13, fontWeight: "800" },

  row: {
    flexDirection: "row",
    gap: 12,
    borderTopWidth: 1,
    marginTop: 12,
  },

  primaryBtn: {
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { fontSize: 14, fontWeight: "900", color: "#fff" },
});
