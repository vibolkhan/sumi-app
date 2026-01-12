
import DataTable, { Column } from '@/components/ui/DataTable';
import FormDialog from '@/components/ui/FormDialog';
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import { JournalEntry } from '@/types/dashboard';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function JournalScreen() {
    const { journalEntries, accounts } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [selectedJE, setSelectedJE] = useState<JournalEntry | null>(null);
    const [dialogVisible, setDialogVisible] = useState(false);

    const columns: Column<JournalEntry>[] = [
        { key: 'date', title: 'Date', width: 120, render: (je) => <Text style={{ color: theme.text }}>{je.date.split('T')[0]}</Text> },
        { key: 'description', title: 'Description', flex: 1 },
        { key: 'sourceId', title: 'Source', width: 120 },
        {
            key: 'total',
            title: 'Amount',
            width: 120,
            render: (je) => {
                const total = je.lines.reduce((acc, l) => acc + l.debit, 0);
                return <Text style={{ color: theme.text, fontWeight: '700' }}>${total.toFixed(2)}</Text>;
            }
        },
    ];

    const handleRowPress = (je: JournalEntry) => {
        setSelectedJE(je);
        setDialogVisible(true);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <DataTable
                data={journalEntries}
                columns={columns}
                onRowPress={handleRowPress}
                searchKey="description"
                searchPlaceholder="Filter entries..."
            />

            <FormDialog
                visible={dialogVisible}
                onClose={() => setDialogVisible(false)}
                title="Journal Entry Details"
                saveLabel="Close"
                onSave={() => setDialogVisible(false)}
            >
                {selectedJE && (
                    <View style={styles.details}>
                        <View style={styles.headerInfo}>
                            <View>
                                <Text style={[styles.label, { color: theme.text }]}>Date</Text>
                                <Text style={{ color: theme.text }}>{selectedJE.date.split('T')[0]}</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={[styles.label, { color: theme.text }]}>ID</Text>
                                <Text style={{ color: theme.text }}>{selectedJE.id}</Text>
                            </View>
                        </View>

                        <Text style={[styles.label, { color: theme.text }]}>Description</Text>
                        <Text style={[styles.value, { color: theme.text }]}>{selectedJE.description}</Text>

                        <View style={[styles.tableHeader, { borderBottomColor: theme.icon }]}>
                            <Text style={[styles.colHeader, { color: theme.text, flex: 2 }]}>Account</Text>
                            <Text style={[styles.colHeader, { color: theme.text, flex: 1, textAlign: 'right' }]}>Debit</Text>
                            <Text style={[styles.colHeader, { color: theme.text, flex: 1, textAlign: 'right' }]}>Credit</Text>
                        </View>

                        <ScrollView>
                            {selectedJE.lines.map((line, idx) => (
                                <View key={idx} style={[styles.lineRow, { borderBottomColor: theme.icon + '30' }]}>
                                    <Text style={{ color: theme.text, flex: 2 }} numberOfLines={1}>
                                        {line.accountCode} - {accounts.find(a => a.code === line.accountCode)?.name || 'Unknown'}
                                    </Text>
                                    <Text style={{ color: theme.text, flex: 1, textAlign: 'right' }}>
                                        {line.debit > 0 ? `$${line.debit.toFixed(2)}` : ''}
                                    </Text>
                                    <Text style={{ color: theme.text, flex: 1, textAlign: 'right' }}>
                                        {line.credit > 0 ? `$${line.credit.toFixed(2)}` : ''}
                                    </Text>
                                </View>
                            ))}
                        </ScrollView>

                        <View style={styles.totalRow}>
                            <Text style={[styles.totalLabel, { color: theme.text, flex: 2 }]}>Total</Text>
                            <Text style={[styles.totalValue, { color: theme.text, flex: 1, textAlign: 'right' }]}>
                                ${selectedJE.lines.reduce((acc, l) => acc + l.debit, 0).toFixed(2)}
                            </Text>
                            <Text style={[styles.totalValue, { color: theme.text, flex: 1, textAlign: 'right' }]}>
                                ${selectedJE.lines.reduce((acc, l) => acc + l.credit, 0).toFixed(2)}
                            </Text>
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
    headerInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    label: { fontSize: 11, fontWeight: '800', opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' },
    value: { fontSize: 16, marginBottom: 24, fontWeight: '600' },
    tableHeader: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, marginBottom: 8 },
    colHeader: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
    lineRow: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1 },
    totalRow: { flexDirection: 'row', paddingVertical: 16, marginTop: 8 },
    totalLabel: { fontSize: 14, fontWeight: '800' },
    totalValue: { fontSize: 14, fontWeight: '800' },
});
