import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';

import SimpleDatePicker from '@/components/ui/SimpleDatePicker';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { PaymentType } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

export default function CheckoutScreen() {
    const { createPurchaseOrder, suppliers } = useDashboard();
    const { items, totalPrice, removeFromCart, clearCart, addToCart, decreaseQty } = useCart();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { width } = useWindowDimensions();

    const isLargeScreen = width >= 1024;

    const [supplierId, setSupplierId] = useState('');
    const [address, setAddress] = useState('');
    const [paymentType, setPaymentType] = useState<PaymentType>('BANK');
    const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split('T')[0]);

    const placeOrder = () => {
        if (items.length === 0) return;

        createPurchaseOrder({
            supplierId,
            items: items.map(i => ({
                productId: i.id,
                qty: i.qty,
                unitPrice: i.price,
                subtotal: i.price * i.qty
            })),
            status: 'DRAFT',
            deliveryAddress: address,
            deliveryDate: deliveryDate,
            paymentType,
            subtotal: totalPrice,
            total: totalPrice,
        });

        clearCart();
        router.replace('/purchasing/orders');
    };

    const renderItem = ({ item }: { item: any }) => {
        if (width < 768) {
            return (
                <View style={[styles.mobileItem, { backgroundColor: theme.icon + '10', borderColor: theme.icon + '30' }]}>
                    <View style={styles.mobileTopRow}>
                        <Image
                            source={{ uri: item.image || 'https://via.placeholder.com/60' }}
                            style={styles.itemImage}
                        />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
                            <Text style={{ color: theme.text, opacity: 0.6, fontSize: 13 }}>${item.price.toFixed(2)}</Text>
                        </View>
                    </View>
                    <View style={styles.mobileBottomRow}>
                        <View style={styles.qtyContainerMobile}>
                            <Pressable
                                onPress={() => decreaseQty(item.id)}
                                style={({ pressed }) => [
                                    styles.qtyBtn,
                                    { backgroundColor: pressed ? theme.icon + '60' : theme.icon + '40' }
                                ]}
                            >
                                <Ionicons name="remove" size={18} color={theme.text} />
                            </Pressable>
                            <Text style={[styles.qtyText, { color: theme.text }]}>{item.qty}</Text>
                            <Pressable
                                onPress={() => addToCart(item, item.qty)}
                                style={({ pressed }) => [
                                    styles.qtyBtn,
                                    { backgroundColor: pressed ? theme.icon + '60' : theme.icon + '40' }
                                ]}
                            >
                                <Ionicons name="add" size={18} color={theme.text} />
                            </Pressable>
                        </View>
                        <Text style={[styles.itemSubtotal, { color: theme.text }]}>${(item.qty * item.price).toFixed(2)}</Text>
                    </View>
                </View>
            );
        }

        return (
            <View style={[styles.item, { borderBottomColor: theme.icon + '30' }]}>
                <Image
                    source={{ uri: item.image || 'https://via.placeholder.com/60' }}
                    style={styles.itemImage}
                />
                <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
                    <Text style={{ color: theme.text, opacity: 0.6, fontSize: 13 }}>${item.price.toFixed(2)}</Text>
                </View>
                <View style={styles.qtyContainer}>
                    <Pressable
                        onPress={() => decreaseQty(item.id)}
                        style={({ pressed }) => [
                            styles.qtyBtn,
                            { backgroundColor: pressed ? theme.icon + '60' : theme.icon + '40' }
                        ]}
                    >
                        <Ionicons name="remove" size={16} color={theme.text} />
                    </Pressable>
                    <Text style={[styles.qtyText, { color: theme.text }]}>{item.qty}</Text>
                    <Pressable
                        onPress={() => addToCart(item, item.qty)}
                        style={({ pressed }) => [
                            styles.qtyBtn,
                            { backgroundColor: pressed ? theme.icon + '60' : theme.icon + '40' }
                        ]}
                    >
                        <Ionicons name="add" size={16} color={theme.text} />
                    </Pressable>
                </View>
                <View style={{ alignItems: 'flex-end', marginLeft: 12, minWidth: 80 }}>
                    <Text style={[styles.itemSubtotal, { color: theme.text }]}>${(item.qty * item.price).toFixed(2)}</Text>
                </View>
            </View>
        );
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.content, { flexDirection: isLargeScreen ? 'row' : 'column' }]}>
                {/* Cart Section */}
                <View style={[styles.card, { backgroundColor: theme.background, borderColor: theme.icon + '40' }]}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="cart-outline" size={24} color={theme.tint} />
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>Shopping Cart</Text>
                    </View>

                    <View style={{ width: '100%' }}>
                        {items.map(item => (
                            <View key={item.id}>
                                {renderItem({ item })}
                            </View>
                        ))}
                        {items.length === 0 && (
                            <View style={styles.emptyContainer}>
                                <Ionicons name="cart-outline" size={48} color={theme.icon} />
                                <Text style={{ color: theme.text, opacity: 0.6, marginTop: 12 }}>Your cart is empty</Text>
                                <Pressable
                                    onPress={() => router.push('/purchasing/catalog')}
                                    style={[styles.browseBtn, { borderColor: theme.tint }]}
                                >
                                    <Text style={{ color: theme.tint, fontWeight: '700' }}>Browse Catalog</Text>
                                </Pressable>
                            </View>
                        )}
                    </View>

                    {items.length > 0 && (
                        <View style={[styles.totalSection, { borderTopColor: theme.icon + '40' }]}>
                            <View style={styles.totalRow}>
                                <Text style={[styles.totalLabel, { color: theme.text }]}>Total Amount</Text>
                                <Text style={[styles.totalValue, { color: theme.tint }]}>${totalPrice.toFixed(2)}</Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Order Details Section */}
                <View style={[styles.card, { backgroundColor: theme.background, borderColor: theme.icon + '40' }]}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="document-text-outline" size={24} color={theme.tint} />
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>Order Details</Text>
                    </View>

                    <Text style={[styles.label, { color: theme.text }]}>Supplier</Text>
                    <View style={[styles.inputContainer, { backgroundColor: theme.icon + '20' }]}>
                        <Ionicons name="business-outline" size={20} color={theme.text + '80'} style={{ marginRight: 10 }} />
                        <TextInput
                            placeholder="Select or enter supplier ID"
                            placeholderTextColor={theme.text + '60'}
                            style={[styles.input, { color: theme.text }]}
                            value={supplierId}
                            onChangeText={setSupplierId}
                        />
                    </View>

                    <Text style={[styles.label, { color: theme.text }]}>Delivery Address</Text>
                    <View style={[styles.inputContainer, { backgroundColor: theme.icon + '20', alignItems: 'flex-start', height: 100, paddingTop: 12 }]}>
                        <Ionicons name="location-outline" size={20} color={theme.text + '80'} style={{ marginRight: 10, marginTop: 2 }} />
                        <TextInput
                            style={[styles.input, { color: theme.text, flex: 1, height: '100%' }]}
                            value={address}
                            onChangeText={setAddress}
                            placeholder="Enter shipping address..."
                            placeholderTextColor={theme.text + '60'}
                            multiline
                            textAlignVertical="top"
                        />
                    </View>

                    <SimpleDatePicker
                        label="Delivery Date"
                        value={deliveryDate}
                        onChange={setDeliveryDate}
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Payment Type</Text>
                    <View style={styles.paymentGroup}>
                        {(['BANK', 'CASH_ON_DELIVERY'] as PaymentType[]).map(type => (
                            <Pressable
                                key={type}
                                onPress={() => setPaymentType(type)}
                                style={[
                                    styles.paymentCard,
                                    {
                                        borderColor: paymentType === type ? theme.tint : theme.icon + '40',
                                        backgroundColor: paymentType === type ? theme.tint + '10' : 'transparent',
                                        borderWidth: 2
                                    }
                                ]}
                            >
                                <Ionicons
                                    name={type === 'BANK' ? "card-outline" : "cash-outline"}
                                    size={24}
                                    color={paymentType === type ? theme.tint : theme.text}
                                />
                                <Text style={[
                                    styles.paymentText,
                                    { color: paymentType === type ? theme.tint : theme.text }
                                ]}>
                                    {type === 'BANK' ? 'Bank' : 'COD'}
                                </Text>
                                {paymentType === type && (
                                    <View style={[styles.checkIcon, { backgroundColor: theme.tint }]}>
                                        <Ionicons name="checkmark" size={12} color="#fff" />
                                    </View>
                                )}
                            </Pressable>
                        ))}
                    </View>

                    <Pressable
                        onPress={placeOrder}
                        disabled={items.length === 0}
                        style={({ pressed }) => [
                            styles.placeBtn,
                            {
                                backgroundColor: items.length > 0 ? theme.tint : theme.icon,
                                opacity: pressed ? 0.8 : 1
                            }
                        ]}
                    >
                        <Text style={styles.placeBtnText}>Place Purchase Order</Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: {
        padding: 16,
        gap: 16,
        maxWidth: 1200,
        alignSelf: 'center',
        width: '100%'
    },
    card: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 3,
        marginBottom: 16,
        minWidth: Platform.OS === 'web' ? 350 : '100%',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        gap: 12
    },
    sectionTitle: { fontSize: 20, fontWeight: '800' },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        width: '100%'
    },
    mobileItem: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        width: '100%',
    },
    mobileTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    mobileBottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.05)',
    },
    itemImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: '#f0f0f0'
    },
    itemName: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginLeft: 'auto',
        paddingHorizontal: 8
    },
    qtyContainerMobile: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    qtyBtn: {
        width: 28,
        height: 28,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    qtyText: { fontSize: 16, fontWeight: '700', minWidth: 20, textAlign: 'center' },
    itemSubtotal: { fontSize: 16, fontWeight: '800' },
    totalSection: { marginTop: 16, paddingTop: 16, borderTopWidth: 1 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalLabel: { fontSize: 16, fontWeight: '700', opacity: 0.6 },
    totalValue: { fontSize: 24, fontWeight: '900' },
    label: { fontSize: 14, fontWeight: '700', marginBottom: 10, marginTop: 20 },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 14,
        paddingHorizontal: 16,
        height: 52,
    },
    input: { flex: 1, fontSize: 15, height: '100%' },
    paymentGroup: { flexDirection: 'row', gap: 12, marginTop: 4 },
    paymentCard: {
        flex: 1,
        height: 80,
        borderRadius: 16,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        position: 'relative',
    },
    paymentText: { fontSize: 12, fontWeight: '700' },
    checkIcon: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 18,
        height: 18,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeBtn: {
        marginTop: 32,
        height: 60,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    placeBtnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
    emptyContainer: { alignItems: 'center', paddingVertical: 40 },
    browseBtn: {
        marginTop: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
    }
});
