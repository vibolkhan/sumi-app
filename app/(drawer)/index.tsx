import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Colors } from '@/constants/theme';
import { useDashboard } from '@/context/DashboardContext';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import React from 'react';

export default function DashboardHome() {
  const { products, stock, purchaseOrders, journalEntries } = useDashboard();
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  const totalStock = stock.reduce((acc, s) => acc + s.qty, 0);
  const pendingOrders = purchaseOrders.filter(po => po.status === 'DRAFT' || po.status === 'CONFIRMED').length;
  const recentEntries = journalEntries.slice(0, 5);

  const stats = [
    { label: 'Total Products', value: products.length, icon: 'cube' as const, color: '#3B82F6', link: '/inventory/products' as any },
    { label: 'Items in Stock', value: totalStock, icon: 'barcode' as const, color: '#10B981', link: '/inventory/stock' as any },
    { label: 'Pending POs', value: pendingOrders, icon: 'document-text' as const, color: '#F59E0B', link: '/purchasing/orders' as any },
    { label: 'Journal Entries', value: journalEntries.length, icon: 'journal' as const, color: '#8B5CF6', link: '/accounting/journal' as any },
  ];

  // Precise width calculation for stats columns
  const getStatWidth = () => {
    const horizontalPadding = isMobile ? 40 : 64;
    const availableWidth = width - horizontalPadding;
    const gap = 20;

    if (isDesktop) return (availableWidth - (3 * gap)) / 4;
    if (isTablet) return (availableWidth - gap) / 2;
    return (availableWidth - gap);
  };

  const statWidth = getStatWidth();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={{ padding: isMobile ? 20 : 32 }}>
      <View style={{ marginBottom: 32 }}>
        <Text style={[styles.greeting, { color: theme.text }]}>Welcome, <Text style={{ fontWeight: '900' }}>Admin</Text></Text>
        <Text style={[styles.subGreeting, { color: theme.text }]}>Here's what's happening today in your business.</Text>
      </View>

      <View style={[styles.statsGrid, { gap: isMobile ? 12 : 20 }]}>
        {stats.map((stat, idx) => (
          <Pressable
            key={idx}
            onPress={() => router.push(stat.link)}
            style={({ pressed }) => [
              styles.statCard,
              {
                backgroundColor: theme.icon + '20',
                width: statWidth,
                transform: [{ scale: pressed ? 0.98 : 1 }]
              }
            ]}
          >
            <View style={[styles.iconWrap, { backgroundColor: stat.color + '15' }]}>
              <Ionicons name={stat.icon} size={isMobile ? 20 : 24} color={stat.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.statValue, { color: theme.text, fontSize: isMobile ? 18 : 24 }]} numberOfLines={1}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.text }]} numberOfLines={1}>{stat.label}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={[styles.sectionRow, { flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 48 : 32 }]}>
        <View style={styles.recentSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={[styles.actionGrid, { gap: isMobile ? 12 : 16 }]}>
            <ActionBtn label="Add Product" icon="add-circle" color="#3B82F6" onPress={() => router.push('/inventory/products')} />
            <ActionBtn label="Shop Catalog" icon="cart" color="#10B981" onPress={() => router.push('/purchasing/catalog')} />
            <ActionBtn label="Check Reports" icon="analytics" color="#8B5CF6" onPress={() => router.push('/accounting/reports')} />
            <ActionBtn label="View Stock" icon="list" color="#6B7280" onPress={() => router.push('/inventory/stock')} />
          </View>
        </View>

        <View style={[styles.recentSection, { flex: 3 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Activity</Text>
          <View style={[styles.activityList, { backgroundColor: theme.icon + '10' }]}>
            {recentEntries.map(je => (
              <View key={je.id} style={[styles.activityRow, { borderBottomColor: theme.icon + '20' }]}>
                <View style={[styles.activityIcon, { backgroundColor: theme.tint + '15' }]}>
                  <Ionicons name="flash" size={14} color={theme.tint} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: theme.text, fontWeight: '700', fontSize: 13 }} numberOfLines={1}>{je.description}</Text>
                  <Text style={{ color: theme.text, fontSize: 11, opacity: 0.6 }}>{je.date.split('T')[0]}</Text>
                </View>
                <Text style={{ color: theme.text, fontWeight: '800', fontSize: 14 }}>
                  ${je.lines.reduce((a, b) => a + b.debit, 0).toFixed(2)}
                </Text>
              </View>
            ))}
            {recentEntries.length === 0 && <Text style={{ color: theme.text, opacity: 0.5, padding: 20, textAlign: 'center' }}>No recent activity</Text>}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function ActionBtn({ label, icon, color, onPress }: any) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { width } = useWindowDimensions();
  const isMobile = width < 768;

  // Calculate width to fit 2 columns perfectly
  const btnWidth = isMobile ? (width - 40 - 12) / 2 : 140;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionBtn,
        {
          backgroundColor: theme.icon + '20',
          width: btnWidth,
          transform: [{ scale: pressed ? 0.96 : 1 }]
        }
      ]}
    >
      <Ionicons name={icon} size={28} color={color} />
      <Text style={{ color: theme.text, fontWeight: '700', marginTop: 10, fontSize: 13 }}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  greeting: { fontSize: 28, fontWeight: '300', marginBottom: 6 },
  subGreeting: { fontSize: 15, opacity: 0.6 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 40, alignItems: 'center', justifyContent: 'center' },
  statCard: {
    padding: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  iconWrap: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontWeight: '900' },
  statLabel: { fontSize: 12, opacity: 0.6, fontWeight: '600', marginTop: -2 },
  sectionRow: { marginBottom: 40 },
  recentSection: {},
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 20 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  actionBtn: {
    paddingVertical: 24,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  activityList: { borderRadius: 20, paddingHorizontal: 4 },
  activityRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16, borderBottomWidth: 1 },
  activityIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
});
