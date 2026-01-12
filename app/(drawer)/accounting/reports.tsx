
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ReportsScreen() {
    const { journalEntries, accounts } = useDashboard();
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [activeTab, setActiveTab] = useState<'PL' | 'BS'>('PL');

    // Compute Account Balances
    const balances = useMemo(() => {
        const map = new Map<string, number>();
        journalEntries.forEach(je => {
            je.lines.forEach(line => {
                const current = map.get(line.accountCode) || 0;
                // Balance = Debit - Credit
                map.set(line.accountCode, current + line.debit - line.credit);
            });
        });
        return map;
    }, [journalEntries]);

    const reportData = useMemo(() => {
        const pl = { income: [] as any[], expense: [] as any[], net: 0 };
        const bs = { assets: [] as any[], liabilities: [] as any[], equity: [] as any[] };

        accounts.forEach(acc => {
            const balance = balances.get(acc.code) || 0;
            if (balance === 0 && acc.type !== 'ASSET') return; // Hide zeros except for core assets maybe

            const item = { ...acc, balance: Math.abs(balance) };

            if (acc.type === 'INCOME' || acc.type === 'EXPENSE') {
                if (acc.type === 'INCOME') {
                    pl.income.push(item);
                    pl.net -= balance; // Credit is income (negative balance in our D-C map)
                } else {
                    pl.expense.push(item);
                    pl.net -= balance; // Debit is expense
                }
            } else {
                if (acc.type === 'ASSET') bs.assets.push(item);
                else if (acc.type === 'LIABILITY') bs.liabilities.push(item);
                else bs.equity.push(item);
            }
        });

        return { pl, bs };
    }, [accounts, balances]);

    const renderPL = () => (
        <ScrollView style={styles.reportContent}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Income</Text>
            {reportData.pl.income.map(acc => (
                <View key={acc.code} style={styles.row}>
                    <Text style={{ color: theme.text }}>{acc.name}</Text>
                    <Text style={{ color: theme.text, fontWeight: '700' }}>${acc.balance.toFixed(2)}</Text>
                </View>
            ))}

            <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 24 }]}>Expenses</Text>
            {reportData.pl.expense.map(acc => (
                <View key={acc.code} style={styles.row}>
                    <Text style={{ color: theme.text }}>{acc.name}</Text>
                    <Text style={{ color: theme.text, fontWeight: '700' }}>${acc.balance.toFixed(2)}</Text>
                </View>
            ))}

            <View style={[styles.netRow, { backgroundColor: theme.icon }]}>
                <Text style={[styles.netLabel, { color: theme.text }]}>Net Profit / Loss</Text>
                <Text style={[styles.netValue, { color: reportData.pl.net >= 0 ? '#10B981' : '#EF4444' }]}>
                    ${Math.abs(reportData.pl.net).toFixed(2)}
                </Text>
            </View>
        </ScrollView>
    );

    const renderBS = () => {
        const totalAssets = reportData.bs.assets.reduce((a, b) => a + b.balance, 0);
        const totalLiabilities = reportData.bs.liabilities.reduce((a, b) => a + b.balance, 0);
        const totalEquity = reportData.bs.equity.reduce((a, b) => a + b.balance, 0);

        return (
            <ScrollView style={styles.reportContent}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Assets</Text>
                {reportData.bs.assets.map(acc => (
                    <View key={acc.code} style={styles.row}>
                        <Text style={{ color: theme.text }}>{acc.name}</Text>
                        <Text style={{ color: theme.text, fontWeight: '700' }}>${acc.balance.toFixed(2)}</Text>
                    </View>
                ))}
                <View style={styles.subTotalRow}>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>Total Assets</Text>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>${totalAssets.toFixed(2)}</Text>
                </View>

                <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 24 }]}>Liabilities</Text>
                {reportData.bs.liabilities.map(acc => (
                    <View key={acc.code} style={styles.row}>
                        <Text style={{ color: theme.text }}>{acc.name}</Text>
                        <Text style={{ color: theme.text, fontWeight: '700' }}>${acc.balance.toFixed(2)}</Text>
                    </View>
                ))}
                <View style={styles.subTotalRow}>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>Total Liabilities</Text>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>${totalLiabilities.toFixed(2)}</Text>
                </View>

                <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 24 }]}>Equity</Text>
                {reportData.bs.equity.map(acc => (
                    <View key={acc.code} style={styles.row}>
                        <Text style={{ color: theme.text }}>{acc.name}</Text>
                        <Text style={{ color: theme.text, fontWeight: '700' }}>${acc.balance.toFixed(2)}</Text>
                    </View>
                ))}
                {/* Net profit also goes to equity for the balance sheet to balance */}
                <View style={styles.row}>
                    <Text style={{ color: theme.text, fontStyle: 'italic' }}>Retained Earnings (Net Profit)</Text>
                    <Text style={{ color: theme.text, fontWeight: '700' }}>${reportData.pl.net.toFixed(2)}</Text>
                </View>
                <View style={styles.subTotalRow}>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>Total Equity</Text>
                    <Text style={{ color: theme.text, fontWeight: '800' }}>${(totalEquity + reportData.pl.net).toFixed(2)}</Text>
                </View>

                <View style={[styles.netRow, { backgroundColor: theme.icon, marginTop: 32 }]}>
                    <Text style={[styles.netLabel, { color: theme.text }]}>Total Liabilities & Equity</Text>
                    <Text style={{ color: theme.text, fontSize: 18, fontWeight: '900' }}>
                        ${(totalLiabilities + totalEquity + reportData.pl.net).toFixed(2)}
                    </Text>
                </View>
            </ScrollView>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.tabs}>
                <Pressable
                    onPress={() => setActiveTab('PL')}
                    style={[styles.tab, activeTab === 'PL' && { borderBottomColor: theme.tint }]}
                >
                    <Text style={[styles.tabText, { color: activeTab === 'PL' ? theme.tint : theme.text }]}>Profit & Loss</Text>
                </Pressable>
                <Pressable
                    onPress={() => setActiveTab('BS')}
                    style={[styles.tab, activeTab === 'BS' && { borderBottomColor: theme.tint }]}
                >
                    <Text style={[styles.tabText, { color: activeTab === 'BS' ? theme.tint : theme.text }]}>Balance Sheet</Text>
                </Pressable>
            </View>

            {activeTab === 'PL' ? renderPL() : renderBS()}

            <Pressable style={[styles.exportBtn, { backgroundColor: theme.icon }]}>
                <Ionicons name="download-outline" size={20} color={theme.text} />
                <Text style={{ color: theme.text, fontWeight: '600', marginLeft: 8 }}>Export to CSV</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
    tab: { flex: 1, paddingVertical: 16, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
    tabText: { fontSize: 14, fontWeight: '700' },
    reportContent: { flex: 1, padding: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.1)', paddingBottom: 8 },
    row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
    subTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.1)', marginTop: 4 },
    netRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderRadius: 16, marginTop: 40, alignItems: 'center' },
    netLabel: { fontSize: 16, fontWeight: '800' },
    netValue: { fontSize: 24, fontWeight: '900' },
    exportBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', margin: 24, height: 48, borderRadius: 12 },
});
