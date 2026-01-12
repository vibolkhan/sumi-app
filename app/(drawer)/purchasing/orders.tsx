
import DataTable, { Column } from '@/components/ui/DataTable';
import FormDialog from '@/components/ui/FormDialog';
import StatusBadge from '@/components/ui/StatusBadge';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { POStatus, PurchaseOrder } from '@/types/dashboard';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function OrdersScreen() {
    const { purchaseOrders, suppliers, updatePOStatus, markPOPaid } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
    const [dialogVisible, setDialogVisible] = useState(false);

    const columns: Column<PurchaseOrder>[] = [
        { key: 'id', title: 'PO ID', width: 120 },
        {
            key: 'status',
            title: 'Status',
            width: 120,
            render: (po) => <StatusBadge status={po.status} />
        },
        {
            key: 'supplier',
            title: 'Supplier',
            flex: 1,
            render: (po) => (
                <Text style={{ color: theme.text }}>
                    {suppliers.find(s => s.id === po.supplierId)?.name || po.supplierId || 'N/A'}
                </Text>
            )
        },
        { key: 'total', title: 'Total', width: 100, render: (po) => <Text style={{ color: theme.text, fontWeight: '700' }}>${po.total.toFixed(2)}</Text> },
        { key: 'deliveryDate', title: 'Deliver By', width: 120 },
        {
            key: 'paid',
            title: 'Paid',
            width: 80,
            render: (po) => po.paid ? <StatusBadge status="PAID" /> : <Text style={{ color: theme.text, opacity: 0.4 }}>No</Text>
        },
    ];

    const handleRowPress = (po: PurchaseOrder) => {
        setSelectedPO(po);
        setDialogVisible(true);
    };

    const action = (id: string, status: POStatus) => {
        updatePOStatus(id, status);
        setDialogVisible(false);
    };

    const pay = (id: string) => {
        markPOPaid(id);
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={purchaseOrders}
                columns={columns}
                onRowPress={handleRowPress}
                searchKey="id"
                searchPlaceholder="Filter by PO ID..."
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title={`Order Details: ${selectedPO?.id}`}
                saveLabel="Close"
                onSave={() => setDialogVisible(false)}
            >
                {selectedPO && (
                    <View style={styles.details}>
                        <View style={styles.infoRow}>
                            <View>
                                <Text style={[styles.label, { color: theme.text }]}>Status</Text>
                                <StatusBadge status={selectedPO.status} />
                            </View>
                            <View>
                                <Text style={[styles.label, { color: theme.text }]}>Payment</Text>
                                <Text style={{ color: theme.text }}>{selectedPO.paymentType}</Text>
                            </View>
                        </View>

                        <Text style={[styles.label, { color: theme.text }]}>Delivery Address</Text>
                        <Text style={[styles.value, { color: theme.text }]}>{selectedPO.deliveryAddress}</Text>

                        <View style={[styles.divider, { backgroundColor: theme.icon }]} />

                        <Text style={[styles.label, { color: theme.text }]}>Items</Text>
                        {selectedPO.items.map((item, idx) => (
                            <View key={idx} style={styles.itemRow}>
                                <Text style={{ color: theme.text, flex: 1 }}>{item.productId} x {item.qty}</Text>
                                <Text style={{ color: theme.text, fontWeight: '700' }}>${item.subtotal.toFixed(2)}</Text>
                            </View>
                        ))}

                        <View style={[styles.totalRow, { borderTopColor: theme.icon }]}>
                            <Text style={[styles.totalLabel, { color: theme.text }]}>Total Amount</Text>
                            <Text style={[styles.totalValue, { color: theme.tint }]}>${selectedPO.total.toFixed(2)}</Text>
                        </View>

                        <View style={styles.actions}>
                            {selectedPO.status === 'DRAFT' && (
                                <Pressable onPress={() => action(selectedPO.id, 'CONFIRMED')} style={[styles.actionBtn, { backgroundColor: '#3B82F6' }]}>
                                    <Text style={styles.actionBtnText}>Confirm Order</Text>
                                </Pressable>
                            )}
                            {selectedPO.status === 'CONFIRMED' && (
                                <Pressable onPress={() => action(selectedPO.id, 'RECEIVED')} style={[styles.actionBtn, { backgroundColor: '#10B981' }]}>
                                    <Text style={styles.actionBtnText}>Receive Goods</Text>
                                </Pressable>
                            )}
                            {!selectedPO.paid && selectedPO.status !== 'CANCELLED' && (
                                <Pressable onPress={() => pay(selectedPO.id)} style={[styles.actionBtn, { backgroundColor: '#F59E0B' }]}>
                                    <Text style={styles.actionBtnText}>Mark Paid</Text>
                                </Pressable>
                            )}
                            {selectedPO.status !== 'CANCELLED' && selectedPO.status !== 'RECEIVED' && (
                                <Pressable onPress={() => action(selectedPO.id, 'CANCELLED')} style={[styles.actionBtn, { backgroundColor: '#EF4444' }]}>
                                    <Text style={styles.actionBtnText}>Cancel</Text>
                                </Pressable>
                            )}
                        </View>
                    </View>
                )}
            </FormDialog>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    details: { paddingTop: 12 },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    label: { fontSize: 12, fontWeight: '800', opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' },
    value: { fontSize: 15, marginBottom: 20 },
    divider: { height: 1, marginVertical: 16 },
    itemRow: { flexDirection: 'row', paddingVertical: 8 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, marginTop: 16, borderTopWidth: 2 },
    totalLabel: { fontSize: 16, fontWeight: '800' },
    totalValue: { fontSize: 20, fontWeight: '900' },
    actions: { marginTop: 24, gap: 10 },
    actionBtn: { height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    actionBtnText: { color: '#fff', fontWeight: '800' },
});
