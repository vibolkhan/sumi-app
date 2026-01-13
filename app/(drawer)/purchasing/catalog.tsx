import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';

import AddToCartSheet from "@/components/carts/AddToCartSheet";
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { Product } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';

// import { useCart } from '@/context/CartContext';





export default function CatalogScreen() {
    const { products } = useDashboard();
    // const { addToCart } = useCart();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { width } = useWindowDimensions();

    const [query, setQuery] = useState('');

    const numColumns = width > 1200 ? 4 : width > 800 ? 3 : width > 600 ? 2 : 1;
    const filteredProducts = useMemo(() => {
        return products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    }, [products, query]);

    const [sheetOpen, setSheetOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const openSheet = (p: Product) => {
        // Map InventoryItem fields to Product fields
        const product: Product = {
            id: p.id,
            name: p.name,
            price: p.price ?? 0,
            imageUri: p.imageUri,
            barcode: p.barcode,
        };
        setSelectedProduct(product);
        setSheetOpen(true);
    };

    const closeSheet = () => {
        setSheetOpen(false);
        setSelectedProduct(null);
    };

    const renderProduct = ({ item }: { item: Product }) => (
        <View style={[styles.card, { backgroundColor: theme.icon, borderColor: theme.icon, width: (width - 24) / numColumns - 12 }]}>
            <Image source={{ uri: item.imageUri || 'https://via.placeholder.com/150' }} style={styles.image} />
            <View style={styles.cardInfo}>
                <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>{item.name}</Text>
                <Text style={[styles.price, { color: theme.tint }]}>${item.price.toFixed(2)}</Text>

                <Pressable
                    onPress={() => openSheet({ id: item.id, name: item.name, price: item.price, imageUri: item.imageUri || '', barcode: item.barcode, })}
                    style={[styles.addBtn, { backgroundColor: theme.tint }]}
                >
                    <Ionicons name="cart-outline" size={18} color="#fff" />
                    <Text style={styles.addBtnText}>Add to Cart</Text>
                </Pressable>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.searchBar}>
                <View style={[styles.searchWrap, { backgroundColor: theme.icon, borderColor: theme.icon }]}>
                    <Ionicons name="search" size={20} color={theme.text} style={{ marginRight: 8 }} />
                    <TextInput
                        placeholder="Search products to purchase..."
                        placeholderTextColor={theme.text + '80'}
                        style={[styles.input, { color: theme.text }]}
                        value={query}
                        onChangeText={setQuery}
                    />
                </View>
            </View>

            <FlatList
                data={filteredProducts}
                renderItem={renderProduct}
                key={numColumns}
                numColumns={numColumns}
                contentContainerStyle={styles.list}
                columnWrapperStyle={numColumns > 1 ? { gap: 16 } : undefined}
                ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 40, color: theme.text }}>No products found</Text>}
            />

            <AddToCartSheet open={sheetOpen} onClose={closeSheet} product={selectedProduct} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    searchBar: { padding: 16 },
    searchWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 14,
        paddingHorizontal: 16,
        borderWidth: 1,
    },
    input: { flex: 1, fontSize: 16 },
    list: { padding: 8, gap: 8, alignItems: 'center' },
    card: {
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
        marginBottom: 16,
    },
    image: { width: '100%', height: 160, resizeMode: 'cover' },
    cardInfo: { padding: 12 },
    name: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
    price: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40,
        borderRadius: 10,
        gap: 8,
    },
    addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
