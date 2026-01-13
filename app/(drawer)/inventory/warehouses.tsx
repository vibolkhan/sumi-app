import DataTable, { Column } from '@/components/ui/DataTable';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import FormDialog from '@/components/ui/FormDialog';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { Warehouse } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function WarehousesScreen() {
    const { warehouses, addWarehouse } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [dialogVisible, setDialogVisible] = useState(false);
    const [formData, setFormData] = useState<Partial<Warehouse>>({});

    const columns: Column<Warehouse>[] = [
        { key: 'id', title: 'ID', width: 100 },
        { key: 'name', title: 'Name', flex: 1 },
        { key: 'location', title: 'Location', flex: 1 },
    ];

    const handleAdd = () => {
        setFormData({ id: `W${Date.now()}`, name: '', location: '' });
        setDialogVisible(true);
    };

    const save = () => {
        if (!formData.name) return;
        addWarehouse(formData as Warehouse);
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={warehouses}
                columns={columns}
                searchKey="name"
                searchPlaceholder="Filter warehouses..."
                rightElement={
                    <Pressable
                        onPress={handleAdd}
                        style={[styles.addBtn, { backgroundColor: theme.tint }]}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                        {/* <Text style={styles.addBtnText}>Add Warehouse</Text> */}
                    </Pressable>
                }
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title="New Warehouse"
                onSave={save}
            >
                <View style={styles.form}>
                    <Text style={[styles.label, { color: theme.text }]}>Warehouse Name</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.name}
                        onChangeText={t => setFormData(p => ({ ...p, name: t }))}
                        placeholder="e.g. West Coast Hub"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Location</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.location}
                        onChangeText={t => setFormData(p => ({ ...p, location: t }))}
                        placeholder="e.g. San Francisco, CA"
                    />
                </View>
            </FormDialog>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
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
});
