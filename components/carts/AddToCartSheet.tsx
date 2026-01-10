import { Product, useCart } from "@/context/CartContext";
import React, { useEffect, useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Ionicons from "@expo/vector-icons/Ionicons";

type Props = {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  initialQty?: number;
};

export default function AddToCartSheet({
  open,
  onClose,
  product,
  initialQty = 1,
}: Props) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const { addToCart } = useCart();
  const [qty, setQty] = useState(initialQty);

  useEffect(() => {
    if (open) setQty(initialQty);
  }, [open, initialQty]);

  const total = useMemo(() => {
    if (!product) return 0;
    return qty * product.price;
  }, [qty, product]);

  if (!product) return null;

  const dec = () => setQty((p) => Math.max(1, p - 1));
  const inc = () => setQty((p) => p + 1);

  const onAdd = () => {
    addToCart(product, qty);
    onClose();
  };

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose} />

      {/* Sheet */}
      <View style={[styles.sheet, { backgroundColor: theme.background, borderColor: theme.icon }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.text }]}>Add to cart</Text>

          <Pressable onPress={onClose} hitSlop={10}>
            <Ionicons name="close" size={22} color={theme.text} />
          </Pressable>
        </View>

        <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={[styles.divider, { backgroundColor: theme.icon }]} />

        <View style={styles.rowBetween}>
          <Text style={[styles.label, { color: theme.text }]}>Quantity</Text>

          <View style={[styles.qtyWrap, { borderColor: theme.icon }]}>
            <Pressable onPress={dec} style={styles.qtyBtn} hitSlop={8}>
              <Ionicons name="remove" size={18} color={theme.text} />
            </Pressable>

            <Text style={[styles.qtyText, { color: theme.text }]}>{qty}</Text>

            <Pressable onPress={inc} style={styles.qtyBtn} hitSlop={8}>
              <Ionicons name="add" size={18} color={theme.text} />
            </Pressable>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <Text style={[styles.label, { color: theme.text }]}>Price</Text>
          <Text style={[styles.value, { color: theme.text }]}>${product.price}</Text>
        </View>

        <View style={styles.rowBetween}>
          <Text style={[styles.label, { color: theme.text }]}>Total</Text>
          <Text style={[styles.total, { color: theme.tint }]}>${total}</Text>
        </View>
          <Pressable
            onPress={onAdd}
            style={[styles.addBtn, { backgroundColor: theme.tint }]}
          >
            <Ionicons name="cart" size={18} color={theme.background} />
            <Text style={[styles.addBtnText, { color: theme.background }]}>
              Add {qty} to cart
            </Text>
          </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderTopWidth: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { fontSize: 18, fontWeight: "700" },
  productName: { marginTop: 10, fontSize: 15, fontWeight: "600" },
  divider: { height: 1, marginVertical: 14, opacity: 0.5 },

  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  label: { fontSize: 14, opacity: 0.9 },
  value: { fontSize: 14, fontWeight: "600" },
  total: { fontSize: 18, fontWeight: "800" },

  qtyWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 999,
    overflow: "hidden",
  },
  qtyBtn: { paddingHorizontal: 12, paddingVertical: 8 },
  qtyText: { minWidth: 40, textAlign: "center", fontSize: 14, fontWeight: "700" },

  addBtn: {
    marginTop: 10,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  addBtnText: { fontSize: 15, fontWeight: "800" },
});
