
import SimpleDatePicker from '@/components/ui/SimpleDatePicker';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { PaymentType } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function CheckoutScreen() {
    const { createPurchaseOrder, suppliers } = useDashboard();
    const { items, totalPrice, removeFromCart, clearCart } = useCart();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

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

    const renderItem = ({ item }: { item: any }) => (
        <View style={[styles.item, { borderBottomColor: theme.icon }]}>
            <View style={{ flex: 1 }}>
                <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
                <Text style={{ color: theme.text, opacity: 0.6 }}>{item.qty} x ${item.price.toFixed(2)}</Text>
            </View>
            <Text style={[styles.itemSubtotal, { color: theme.text }]}>${(item.qty * item.price).toFixed(2)}</Text>
            <Pressable onPress={() => removeFromCart(item.id)} style={{ marginLeft: 16 }}>
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </Pressable>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.content}>
                <View style={styles.cartSection}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Shopping Cart</Text>
                    <FlatList
                        data={items}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        ListEmptyComponent={<Text style={{ color: theme.text, padding: 20, textAlign: 'center' }}>Cart is empty</Text>}
                    />
                    <View style={[styles.totalRow, { borderTopColor: theme.icon }]}>
                        <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
                        <Text style={[styles.totalValue, { color: theme.tint }]}>${totalPrice.toFixed(2)}</Text>
                    </View>
                </View>

                <ScrollView style={styles.formSection} contentContainerStyle={{ padding: 20 }}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Order Details</Text>

                    <Text style={[styles.label, { color: theme.text }]}>Supplier</Text>
                    <View style={[styles.pickerWrap, { backgroundColor: theme.icon }]}>
                        <TextInput
                            placeholder="Select or enter supplier ID"
                            placeholderTextColor={theme.text + '80'}
                            style={[styles.input, { color: theme.text }]}
                            value={supplierId}
                            onChangeText={setSupplierId}
                        />
                    </View>

                    <Text style={[styles.label, { color: theme.text }]}>Delivery Address</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon, height: 80 }]}
                        value={address}
                        onChangeText={setAddress}
                        placeholder="Shipping address..."
                        multiline
                    />

                    <SimpleDatePicker
                        label="Delivery Date"
                        value={deliveryDate}
                        onChange={setDeliveryDate}
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Payment Type</Text>
                    <View style={styles.radioGroup}>
                        {(['BANK', 'CASH_ON_DELIVERY'] as PaymentType[]).map(type => (
                            <Pressable
                                key={type}
                                onPress={() => setPaymentType(type)}
                                style={[
                                    styles.radioBtn,
                                    { borderColor: theme.tint, backgroundColor: paymentType === type ? theme.tint : 'transparent' }
                                ]}
                            >
                                <Text style={{ color: paymentType === type ? '#fff' : theme.text, fontSize: 12, fontWeight: '700' }}>
                                    {type.replace(/_/g, ' ')}
                                </Text>
                            </Pressable>
                        ))}
                    </View>

                    <Pressable
                        onPress={placeOrder}
                        disabled={items.length === 0}
                        style={[styles.placeBtn, { backgroundColor: items.length > 0 ? theme.tint : theme.icon }]}
                    >
                        <Text style={styles.placeBtnText}>Place Purchase Order</Text>
                    </Pressable>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, flexDirection: Platform.OS === 'web' ? 'row' : 'column' },
    cartSection: { flex: 1, padding: 20 },
    formSection: { flex: 1, borderLeftWidth: Platform.OS === 'web' ? 1 : 0, borderLeftColor: 'rgba(0,0,0,0.05)' },
    sectionTitle: { fontSize: 20, fontWeight: '800', marginBottom: 20 },
    item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
    itemName: { fontSize: 16, fontWeight: '700' },
    itemSubtotal: { fontSize: 16, fontWeight: '800' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, paddingTop: 20, borderTopWidth: 2 },
    totalLabel: { fontSize: 20, fontWeight: '700' },
    totalValue: { fontSize: 24, fontWeight: '900' },
    label: { fontSize: 13, fontWeight: '700', marginBottom: 6, marginTop: 16 },
    input: { height: 48, borderRadius: 12, paddingHorizontal: 16, fontSize: 15 },
    pickerWrap: { borderRadius: 12, overflow: 'hidden' },
    radioGroup: { flexDirection: 'row', gap: 10, marginTop: 8 },
    radioBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1 },
    placeBtn: { marginTop: 32, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    placeBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
