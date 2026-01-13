import DataTable, { Column } from '@/components/ui/DataTable';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import FormDialog from '@/components/ui/FormDialog';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { Supplier } from '@/types/dashboard';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function SuppliersScreen() {
    const { suppliers, addSupplier } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [dialogVisible, setDialogVisible] = useState(false);
    const [formData, setFormData] = useState<Partial<Supplier>>({});

    const columns: Column<Supplier>[] = [
        { key: 'name', title: 'Supplier Name', flex: 1 },
        { key: 'email', title: 'Email', flex: 1 },
        { key: 'phone', title: 'Phone', width: 150 },
    ];

    const handleAdd = () => {
        setFormData({ id: `S${Date.now()}`, name: '', email: '', phone: '', address: '' });
        setDialogVisible(true);
    };

    const save = () => {
        if (!formData.name) return;
        addSupplier(formData as Supplier);
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={suppliers}
                columns={columns}
                searchKey="name"
                searchPlaceholder="Filter suppliers..."
                rightElement={
                    <Pressable
                        onPress={handleAdd}
                        style={[styles.addBtn, { backgroundColor: theme.tint }]}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                        {/* <Text style={styles.addBtnText}>Add Supplier</Text> */}
                    </Pressable>
                }
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title="New Supplier"
                onSave={save}
            >
                <View style={styles.form}>
                    <Text style={[styles.label, { color: theme.text }]}>Supplier Name</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.name}
                        onChangeText={t => setFormData(p => ({ ...p, name: t }))}
                        placeholder="e.g. Acme Corp"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Email</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.email}
                        onChangeText={t => setFormData(p => ({ ...p, email: t }))}
                        placeholder="contact@acme.com"
                        keyboardType="email-address"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Phone</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.phone}
                        onChangeText={t => setFormData(p => ({ ...p, phone: t }))}
                        placeholder="+1 234 567 890"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Address</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon, height: 80 }]}
                        value={formData.address}
                        onChangeText={t => setFormData(p => ({ ...p, address: t }))}
                        placeholder="Street address city, state"
                        multiline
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
