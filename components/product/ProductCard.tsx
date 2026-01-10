import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { Product } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

export default function ProductCard({
  item,
  cardWidth,
  onPress,
  onAddPress,
}: {
  item: Product & { imageUri?: string | null; unitPrice?: number };
  cardWidth: number;
  onPress?: () => void;
  onAddPress: () => void;
}) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  // ✅ stable image (no re-random every render)
  const imageUrl =
    item.imageUri ?? `https://picsum.photos/seed/${item.id}/400/300`;

  const openDetail = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/(drawer)/inventory/${item.id}`);
    }
  };

  return (
    <Pressable
      onPress={openDetail}
      style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}
    >
      <View
        style={[
          styles.card,
          { width: cardWidth, backgroundColor: theme.background, borderColor: theme.icon },
        ]}
      >
        <Image source={{ uri: imageUrl }} style={styles.image} />

        <View style={styles.content}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
            {item.name}
          </Text>

          <View style={styles.footer}>
            <Text style={[styles.price, { color: theme.tint }]}>
              ${Number((item as any).unitPrice ?? item.price ?? 0)}
            </Text>

            <Pressable
              onPress={(e) => {
                e.stopPropagation(); // ✅ don't open detail
                onAddPress();
              }}
              style={[styles.addBtn, { borderColor: theme.tint }]}
            >
              <Ionicons name="cart-outline" size={18} color={theme.tint} />
              <Text style={[styles.addText, { color: theme.tint }]}>Add</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, overflow: "hidden", borderWidth: 1 },
  image: { width: "100%", height: 160 },
  content: { padding: 12 },
  name: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  price: { fontSize: 16, fontWeight: "bold" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  addText: { fontSize: 14, fontWeight: "600" },
});
