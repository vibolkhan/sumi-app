
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const STATUS_COLORS = {
    DRAFT: { bg: '#F3F4F6', text: '#374151' },
    CONFIRMED: { bg: '#DBEAFE', text: '#1E40AF' },
    RECEIVED: { bg: '#D1FAE5', text: '#065F46' },
    CANCELLED: { bg: '#FEE2E2', text: '#991B1B' },
    PAID: { bg: '#FEF3C7', text: '#92400E' },
};

export default function StatusBadge({ status }: { status: string }) {
    const colors = STATUS_COLORS[status as keyof typeof STATUS_COLORS] || STATUS_COLORS.DRAFT;

    return (
        <View style={[styles.badge, { backgroundColor: colors.bg }]}>
            <Text style={[styles.text, { color: colors.text }]}>{status}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 999,
        alignSelf: 'flex-start',
    },
    text: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
});
