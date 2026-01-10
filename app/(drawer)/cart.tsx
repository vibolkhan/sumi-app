import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useCart } from "../../context/CartContext";

export default function CartScreen() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];
  const { items, totalPrice, totalQty, decreaseQty, addToCart, removeFromCart, clearCart } =
    useCart();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: theme.text }]}>My Cart</Text>

        {items.length > 0 && (
          <Pressable onPress={clearCart} style={[styles.clearBtn, { borderColor: theme.icon }]}>
            <Text style={{ color: theme.text }}>Clear</Text>
          </Pressable>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="cart-outline" size={44} color={theme.icon} />
          <Text style={{ color: theme.icon, marginTop: 8 }}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <View style={[styles.row, { borderColor: theme.icon }]}>
                <Image source={{ uri: item.image }} style={styles.thumb} />

                <View style={{ flex: 1 }}>
                  <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={{ color: theme.icon }}>${item.price}</Text>

                  <View style={styles.qtyRow}>
                    <Pressable
                      onPress={() => decreaseQty(item.id)}
                      style={[styles.qtyBtn, { borderColor: theme.icon }]}
                    >
                      <Ionicons name="remove" size={16} color={theme.text} />
                    </Pressable>

                    <Text style={{ color: theme.text, width: 28, textAlign: "center" }}>
                      {item.qty}
                    </Text>

                    <Pressable
                      onPress={() => addToCart(item)}
                      style={[styles.qtyBtn, { borderColor: theme.icon }]}
                    >
                      <Ionicons name="add" size={16} color={theme.text} />
                    </Pressable>

                    <Pressable onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                      <Text style={{ color: theme.tint, fontWeight: "600" }}>Remove</Text>
                    </Pressable>
                  </View>
                </View>

                <Text style={[styles.subTotal, { color: theme.text }]}>
                  ${(item.price * item.qty).toFixed(2)}
                </Text>
              </View>
            )}
          />

          <View style={[styles.summary, { borderColor: theme.icon, backgroundColor: theme.background }]}>
            <Text style={{ color: theme.text, fontWeight: "700" }}>
              Items: {totalQty}
            </Text>
            <Text style={{ color: theme.text, fontWeight: "800", fontSize: 16 }}>
              Total: ${totalPrice.toFixed(2)}
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "800" },
  clearBtn: { paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderRadius: 10 },

  empty: { flex: 1, alignItems: "center", justifyContent: "center" },

  row: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  thumb: { width: 64, height: 64, borderRadius: 10 },
  name: { fontSize: 15, fontWeight: "700" },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8 },
  qtyBtn: { width: 32, height: 32, borderRadius: 8, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  removeBtn: { marginLeft: 8 },

  subTotal: { fontWeight: "800", marginLeft: 8 },

  summary: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
