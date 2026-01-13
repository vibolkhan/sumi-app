import DataTable, { Column } from '@/components/ui/DataTable';
import { Account, AccountType } from '@/types/dashboard';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import FormDialog from '@/components/ui/FormDialog';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function COAScreen() {
    const { accounts, addAccount } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [dialogVisible, setDialogVisible] = useState(false);
    const [formData, setFormData] = useState<Partial<Account>>({ type: 'ASSET' });

    const columns: Column<Account>[] = [
        { key: 'code', title: 'Code', width: 100 },
        { key: 'name', title: 'Account Name', flex: 1 },
        {
            key: 'type',
            title: 'Type',
            width: 150,
            render: (a) => (
                <View style={[styles.typeBadge, { backgroundColor: getTypeColor(a.type) }]}>
                    <Text style={styles.typeText}>{a.type}</Text>
                </View>
            )
        },
    ];

    const handleAdd = () => {
        setFormData({ code: '', name: '', type: 'ASSET' });
        setDialogVisible(true);
    };

    const save = () => {
        if (!formData.code || !formData.name) return;
        addAccount(formData as Account);
        setDialogVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={accounts}
                columns={columns}
                searchKey="name"
                searchPlaceholder="Filter accounts..."
                rightElement={
                    <Pressable
                        onPress={handleAdd}
                        style={[styles.addBtn, { backgroundColor: theme.tint }]}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                        {/* <Text style={styles.addBtnText}>Add Account</Text> */}
                    </Pressable>
                }
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title="New Account"
                onSave={save}
            >
                <View style={styles.form}>
                    <Text style={[styles.label, { color: theme.text }]}>Account Code</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.code}
                        onChangeText={t => setFormData(p => ({ ...p, code: t }))}
                        placeholder="e.g. 1010"
                        keyboardType="numeric"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Account Name</Text>
                    <TextInput
                        style={[styles.input, { color: theme.text, backgroundColor: theme.icon }]}
                        value={formData.name}
                        onChangeText={t => setFormData(p => ({ ...p, name: t }))}
                        placeholder="e.g. Petty Cash"
                    />

                    <Text style={[styles.label, { color: theme.text }]}>Account Type</Text>
                    <View style={styles.typeGrid}>
                        {(['ASSET', 'LIABILITY', 'EQUITY', 'INCOME', 'EXPENSE'] as AccountType[]).map(type => (
                            <Pressable
                                key={type}
                                onPress={() => setFormData(p => ({ ...p, type }))}
                                style={[
                                    styles.typeBtn,
                                    {
                                        backgroundColor: formData.type === type ? getTypeColor(type) : theme.icon,
                                        opacity: formData.type === type ? 1 : 0.6
                                    }
                                ]}
                            >
                                <Text style={[styles.typeBtnText, { color: formData.type === type ? '#fff' : theme.text }]}>
                                    {type}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </View>
            </FormDialog>
        </View>
    );
}

function getTypeColor(type: AccountType) {
    switch (type) {
        case 'ASSET': return '#3B82F6';
        case 'LIABILITY': return '#F59E0B';
        case 'EQUITY': return '#8B5CF6';
        case 'INCOME': return '#10B981';
        case 'EXPENSE': return '#EF4444';
        default: return '#6B7280';
    }
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    typeBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start' },
    typeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
    addBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 44, borderRadius: 12 },
    addBtnText: { color: '#fff', fontWeight: '700', marginLeft: 8 },
    form: { paddingTop: 10 },
    label: { fontSize: 13, fontWeight: '700', marginBottom: 6, marginTop: 12 },
    input: { height: 44, borderRadius: 10, paddingHorizontal: 12, fontSize: 14 },
    typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
    typeBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
    typeBtnText: { fontSize: 11, fontWeight: '700' },
});
