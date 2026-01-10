import { InventoryItem, loadInventoryItems, saveInventoryItems } from "@/storage/inventoryStorage";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";

import AddToCartSheet from "@/components/carts/AddToCartSheet";
import Chip from "@/components/common/chip";
import ProductCard from "@/components/product/ProductCard";
import SearchBarWithScan from "@/components/product/SearhBar";
import { Colors } from "@/constants/theme";
import { Product } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";

type DisplayProduct = InventoryItem & { price?: number; image?: string; imageUri?: string | null; unitPrice?: number };

const PRODUCTS: DisplayProduct[] = [];

function getColumns(width: number) {
  if (width >= 1200) return 4;
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
}

export default function ProductScreen() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const { width } = useWindowDimensions();
  const numColumns = getColumns(width);

  const gap = 12;
  const screenPadding = 24;

  const maxWidth = 1200;
  const containerWidth = Math.min(width, maxWidth);

  const cardWidth =
    (containerWidth - screenPadding * 2 - gap * (numColumns - 1)) / numColumns;

  const [data, setData] = useState<DisplayProduct[]>(PRODUCTS);
  const [refreshing, setRefreshing] = useState(false);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openSheet = (p: DisplayProduct) => {
    // Map InventoryItem fields to Product fields
    const product: Product = {
      id: p.id,
      name: p.name,
      price: p.unitPrice ?? p.price ?? 0,
      image: p.imageUri ?? p.image ?? "",
    };
    setSelectedProduct(product);
    setSheetOpen(true);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    setSelectedProduct(null);
  };

  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<
    "All" | "lowStock" | "zoneA" | "zoneB" | "zoneC"
  >("All");

  // ✅ always reload when back from create/detail
  useFocusEffect(
    React.useCallback(() => {
      (async () => {
        const saved = await loadInventoryItems();
        if (saved) setData(saved);
      })();
    }, [])
  );

  const didLoadRef = useRef(false);
  useEffect(() => {
    (async () => {
      const saved = await loadInventoryItems();
      if (saved && saved.length) setData(saved);
      else setData(PRODUCTS);
      didLoadRef.current = true;
    })();
  }, []);

  useEffect(() => {
    if (!didLoadRef.current) return;
    saveInventoryItems(data);
  }, [data]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 800));
    setData((prev) => [...prev].sort(() => Math.random() - 0.5));
    setRefreshing(false);
  }, []);

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    if (!keyword) return data;
    return data.filter((p: any) => (p.name ?? "").toLowerCase().includes(keyword));
  }, [data, q]);

  const openDetail = (id: string) => {
    router.push(`/(drawer)/inventory/${id}`);
  };

  return (
    <View style={[styles.page, { backgroundColor: theme.background }]}>
      <SearchBarWithScan value={q} onChangeText={setQ} style={{ marginTop: 18 }} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, gap: 10 }}
      >
        <Chip label="All items" selected={selected === "All"} onPress={() => setSelected("All")} />
        <Chip label="Low stock" selected={selected === "lowStock"} onPress={() => setSelected("lowStock")} />
        <Chip label="Zone A" selected={selected === "zoneA"} onPress={() => setSelected("zoneA")} />
        <Chip label="Zone B" selected={selected === "zoneB"} onPress={() => setSelected("zoneB")} />
        <Chip label="Zone C" selected={selected === "zoneC"} onPress={() => setSelected("zoneC")} />
      </ScrollView>

      <View style={[styles.centerWrap, { width: containerWidth }]}>
        <FlatList
          data={filtered}
          key={numColumns}
          numColumns={numColumns}
          keyExtractor={(item: any) => item.id}
          columnWrapperStyle={numColumns > 1 ? { gap } : undefined}
          contentContainerStyle={{ padding: screenPadding, gap }}
          renderItem={({ item }: any) => (
            <ProductCard
              item={item}
              cardWidth={cardWidth}
              onPress={() => openDetail(item.id)}      // ✅ open detail
              onAddPress={() => openSheet(item)}       // ✅ keep add sheet
            />
          )}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.icon}
              colors={[theme.icon]}
            />
          }
        />

        <AddToCartSheet open={sheetOpen} onClose={closeSheet} product={selectedProduct} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: "center" },
  centerWrap: { flex: 1 },
});
