
import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export default function DashboardHome() {
  const { products, stock, purchaseOrders, journalEntries } = useDashboard();
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { width } = useWindowDimensions();

  const totalStock = stock.reduce((acc, s) => acc + s.qty, 0);
  const pendingOrders = purchaseOrders.filter(po => po.status === 'DRAFT' || po.status === 'CONFIRMED').length;
  const recentEntries = journalEntries.slice(0, 5);

  const stats = [
    { label: 'Total Products', value: products.length, icon: 'cube' as const, color: '#3B82F6', link: '/inventory/products' as any },
    { label: 'Items in Stock', value: totalStock, icon: 'barcode' as const, color: '#10B981', link: '/inventory/stock' as any },
    { label: 'Pending POs', value: pendingOrders, icon: 'document-text' as const, color: '#F59E0B', link: '/purchasing/orders' as any },
    { label: 'Journal Entries', value: journalEntries.length, icon: 'journal' as const, color: '#8B5CF6', link: '/accounting/journal' as any },
  ];

  const cardWidth = width > 800 ? (width - 300) / 4 : (width - 64) / 2;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={{ padding: 24 }}>
      <Text style={[styles.greeting, { color: theme.text }]}>Welcome, <Text style={{ fontWeight: '900' }}>Admin</Text></Text>
      <Text style={[styles.subGreeting, { color: theme.text }]}>Here's what's happening today in your business.</Text>

      <View style={styles.statsGrid}>
        {stats.map((stat, idx) => (
          <Pressable
            key={idx}
            onPress={() => router.push(stat.link)}
            style={[styles.statCard, { backgroundColor: theme.icon, width: cardWidth }]}
          >
            <View style={[styles.iconWrap, { backgroundColor: stat.color + '20' }]}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
            </View>
            <View>
              <Text style={[styles.statValue, { color: theme.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.text }]}>{stat.label}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.sectionRow}>
        <View style={[styles.recentSection, { flex: 2 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <ActionBtn label="Add Product" icon="add-circle" color="#3B82F6" onPress={() => router.push('/inventory/products')} />
            <ActionBtn label="Shop Catalog" icon="cart" color="#10B981" onPress={() => router.push('/purchasing/catalog')} />
            <ActionBtn label="Check Reports" icon="analytics" color="#8B5CF6" onPress={() => router.push('/accounting/reports')} />
            <ActionBtn label="View Stock" icon="list" color="#6B7280" onPress={() => router.push('/inventory/stock')} />
          </View>
        </View>

        <View style={[styles.recentSection, { flex: 3 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Activity</Text>
          {recentEntries.map(je => (
            <View key={je.id} style={[styles.activityRow, { borderBottomColor: theme.icon }]}>
              <Ionicons name="flash" size={16} color={theme.tint} style={{ marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: theme.text, fontWeight: '700' }} numberOfLines={1}>{je.description}</Text>
                <Text style={{ color: theme.text, fontSize: 12, opacity: 0.6 }}>{je.date.split('T')[0]}</Text>
              </View>
              <Text style={{ color: theme.text, fontWeight: '800' }}>
                ${je.lines.reduce((a, b) => a + b.debit, 0).toFixed(2)}
              </Text>
            </View>
          ))}
          {recentEntries.length === 0 && <Text style={{ color: theme.text, opacity: 0.5, padding: 20 }}>No recent activity</Text>}
        </View>
      </View>
    </ScrollView>
  );
}

function ActionBtn({ label, icon, color, onPress }: any) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? 'light'];
  return (
    <Pressable onPress={onPress} style={[styles.actionBtn, { backgroundColor: theme.icon }]}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={{ color: theme.text, fontWeight: '700', marginTop: 8 }}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  greeting: { fontSize: 28, fontWeight: '300', marginBottom: 6 },
  subGreeting: { fontSize: 15, opacity: 0.6, marginBottom: 32 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginBottom: 40 },
  statCard: { padding: 20, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 20 },
  iconWrap: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: 24, fontWeight: '900' },
  statLabel: { fontSize: 13, opacity: 0.7, fontWeight: '600' },
  sectionRow: { flexDirection: Platform.OS === 'web' ? 'row' : 'column', gap: 32 },
  recentSection: {},
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 20 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionBtn: { width: '47%', padding: 20, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  activityRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1 },
});
