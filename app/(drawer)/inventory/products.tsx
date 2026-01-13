import DataTable, { Column } from '@/components/ui/DataTable';
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import FormDialog from '@/components/ui/FormDialog';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { Product } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProductsScreen() {
    const { products, addProduct, updateProduct, deleteProduct } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [dialogVisible, setDialogVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState<Partial<Product>>({});

    const columns: Column<Product>[] = [
        {
            key: 'imageUri',
            title: 'Img',
            width: 60,
            render: (p) => (
                <Image
                    source={{ uri: p.imageUri || 'https://via.placeholder.com/40' }}
                    style={styles.thumbnail}
                />
            )
        },
        { key: 'id', title: 'ID', width: 60 },
        { key: 'name', title: 'Name', flex: 1 },
        { key: 'price', title: 'Price', width: 100, render: (p) => <Text style={{ color: theme.text }}>${p.price.toFixed(2)}</Text> },
        { key: 'barcode', title: 'Barcode', width: 150 },
        {
            key: 'actions',
            title: '',
            width: 80,
            render: (p) => (
                <View style={styles.actionRow}>
                    <Pressable onPress={() => handleEdit(p)} hitSlop={8}>
                        <Ionicons name="pencil" size={18} color={theme.tint} style={{ marginRight: 12 }} />
                    </Pressable>
                    <Pressable onPress={() => deleteProduct(p.id)} hitSlop={8}>
                        <Ionicons name="trash" size={18} color="#EF4444" />
                    </Pressable>
                </View>
            )
        },
    ];

    const handleEdit = (p: Product) => {
        setEditingProduct(p);
        setFormData(p);
        setDialogVisible(true);
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setFormData({ id: String(Date.now()), name: '', price: 0, barcode: '' });
        setDialogVisible(true);
    };

    const save = () => {
        if (!formData.name || !formData.barcode) return;

        if (editingProduct) {
            updateProduct(formData as Product);
        } else {
            addProduct(formData as Product);
        }
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={products}
                columns={columns}
                searchKey="name"
                searchPlaceholder="Filter products..."
                rightElement={
                    <Pressable
                        onPress={handleAdd}
                        style={[styles.addBtn, { backgroundColor: theme.tint }]}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                        {/* <Text style={styles.addBtnText}>Add Product</Text> */}
                    </Pressable>
                }
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title={editingProduct ? "Edit Product" : "New Product"}
                onSave={save}
            >
                <View style={styles.form}>
                    <Text style={[styles.label, { color: theme.text }]}>Product Name</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.name}
                        onChangeText={t => setFormData(p => ({ ...p, name: t }))}
                        placeholder="e.g. Arabica Roast"
                    />

                    <View style={styles.row}>
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.label, { color: theme.text }]}>Price</Text>
                            <TextInput
                                style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                                value={String(formData.price || '')}
                                keyboardType="numeric"
                                onChangeText={t => setFormData(p => ({ ...p, price: parseFloat(t) || 0 }))}
                                placeholder="0.00"
                            />
                        </View>
                        <View style={{ width: 12 }} />
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.label, { color: theme.text }]}>Barcode</Text>
                            <TextInput
                                style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                                value={formData.barcode}
                                onChangeText={t => setFormData(p => ({ ...p, barcode: t }))}
                                placeholder="EAN-13"
                            />
                        </View>
                    </View>

                    <Text style={[styles.label, { color: theme.text }]}>Image URL (Optional)</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.imageUri ?? ''}
                        onChangeText={t => setFormData(p => ({ ...p, imageUri: t }))}
                        placeholder="https://..."
                    />
                </View>
            </FormDialog>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    thumbnail: { width: 36, height: 36, borderRadius: 6 },
    actionRow: { flexDirection: 'row', alignItems: 'center' },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        height: 44,
        borderRadius: 12
    },
    addBtnText: { color: '#fff', fontWeight: '700', marginLeft: 8 },
    form: { paddingTop: 10 },
    label: { fontSize: 13, fontWeight: '700', marginBottom: 6, marginTop: 12 },
    input: {
        height: 44,
        borderRadius: 10,
        paddingHorizontal: 12,
        fontSize: 14
    },
    row: { flexDirection: 'row' },
});
