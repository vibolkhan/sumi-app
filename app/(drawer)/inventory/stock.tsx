
import Chip from '@/components/common/chip';
import DataTable, { Column } from '@/components/ui/DataTable';
import FormDialog from '@/components/ui/FormDialog';
import Stepper from '@/components/ui/Stepper';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { StockItem } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type StockEntry = StockItem & { productName: string; warehouseName: string; id: string };

export default function StockScreen() {
    const { stock, products, warehouses, updateStock } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [selectedWarehouseId, setSelectedWarehouseId] = useState<string | 'All'>('All');
    const [dialogVisible, setDialogVisible] = useState(false);
    const [editItem, setEditItem] = useState<StockEntry | null>(null);
    const [newQty, setNewQty] = useState(0);

    const stockEntries: StockEntry[] = useMemo(() => {
        return stock.map(s => {
            const product = products.find(p => p.id === s.productId);
            const warehouse = warehouses.find(w => w.id === s.warehouseId);
            return {
                ...s,
                id: `${s.productId}-${s.warehouseId}`,
                productName: product?.name || 'Unknown Product',
                warehouseName: warehouse?.name || 'Unknown Warehouse',
            };
        }).filter(s => selectedWarehouseId === 'All' || s.warehouseId === selectedWarehouseId);
    }, [stock, products, warehouses, selectedWarehouseId]);

    const columns: Column<StockEntry>[] = [
        { key: 'productId', title: 'SKU/ID', width: 80 },
        { key: 'productName', title: 'Product', flex: 1 },
        { key: 'warehouseName', title: 'Warehouse', flex: 1 },
        {
            key: 'qty',
            title: 'Qty on Hand',
            width: 120,
            render: (s) => (
                <Text style={[styles.qtyText, { color: s.qty < 50 ? '#EF4444' : theme.text }]}>
                    {s.qty}
                </Text>
            )
        },
        {
            key: 'actions',
            title: '',
            width: 60,
            render: (s) => (
                <Pressable onPress={() => handleEdit(s)} hitSlop={8}>
                    <Ionicons name="pencil" size={18} color={theme.tint} />
                </Pressable>
            )
        },
    ];

    const handleEdit = (s: StockEntry) => {
        setEditItem(s);
        setNewQty(s.qty);
        setDialogVisible(true);
    };

    const save = () => {
        if (!editItem) return;
        const delta = newQty - editItem.qty;
        updateStock(editItem.productId, editItem.warehouseId, delta);
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.filterBar}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
                    <Chip
                        label="All Warehouses"
                        selected={selectedWarehouseId === 'All'}
                        onPress={() => setSelectedWarehouseId('All')}
                    />
                    {warehouses.map(w => (
                        <Chip
                            key={w.id}
                            label={w.name}
                            selected={selectedWarehouseId === w.id}
                            onPress={() => setSelectedWarehouseId(w.id)}
                        />
                    ))}
                </ScrollView>
            </View>

            <DataTable
                data={stockEntries}
                columns={columns}
                searchKey="productName"
                searchPlaceholder="Filter stock..."
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title="Adjust Inventory"
                onSave={save}
                saveLabel="Update Qty"
            >
                <View style={styles.form}>
                    <Text style={[styles.info, { color: theme.text }]}>
                        Adjusting <Text style={{ fontWeight: '800' }}>{editItem?.productName}</Text> in
                        <Text style={{ fontWeight: '800' }}> {editItem?.warehouseName}</Text>
                    </Text>

                    <Text style={[styles.label, { color: theme.text }]}>New Quantity on Hand</Text>
                    <Stepper value={newQty} onChange={setNewQty} min={0} />
                </View>
            </FormDialog>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    filterBar: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
    qtyText: { fontSize: 16, fontWeight: '700' },
    form: { paddingTop: 10 },
    info: { fontSize: 15, marginBottom: 20, lineHeight: 22 },
    label: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
});
