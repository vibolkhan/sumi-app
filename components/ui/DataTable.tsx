
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useMemo, useState } from 'react';
import {
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet, Text,
    TextInput,
    useWindowDimensions,
    View
} from 'react-native';

export interface Column<T> {
    key: keyof T | string;
    title: string;
    flex?: number;
    width?: number;
    render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    onRowPress?: (item: T) => void;
    searchPlaceholder?: string;
    searchKey?: keyof T;
    rightElement?: React.ReactNode;
}

export default function DataTable<T extends { id: string | number }>({
    data,
    columns,
    onRowPress,
    searchPlaceholder = "Search...",
    searchKey,
    rightElement
}: DataTableProps<T>) {
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [query, setQuery] = useState('');
    const { width } = useWindowDimensions();

    const filteredData = useMemo(() => {
        if (!query || !searchKey) return data;
        return data.filter(item =>
            String(item[searchKey]).toLowerCase().includes(query.toLowerCase())
        );
    }, [data, query, searchKey]);

    const isMobile = width < 768;

    const renderHeader = () => (
        <View style={[styles.header, { backgroundColor: theme.icon, borderBottomColor: theme.icon }]}>
            {columns.map((col, idx) => (
                <View key={idx} style={{ flex: col.flex, width: col.width, paddingHorizontal: 8 }}>
                    <Text style={[styles.headerText, { color: theme.text }]}>{col.title}</Text>
                </View>
            ))}
        </View>
    );

    const renderItem = ({ item }: { item: T }) => {
        if (isMobile) {
            return (
                <Pressable
                    onPress={() => onRowPress?.(item)}
                    style={({ pressed }) => [
                        styles.card,
                        {
                            borderColor: theme.icon + '40',
                            backgroundColor: theme.background
                        },
                        pressed && { backgroundColor: theme.icon + '20' }
                    ]}
                >
                    {columns.map((col, idx) => (
                        <View key={idx} style={styles.cardRow}>
                            <Text style={[styles.cardLabel, { color: theme.text, opacity: 0.5 }]}>{col.title}</Text>
                            <View style={[styles.cardValue, { flex: col.flex }]}>
                                {col.render ? (
                                    col.render(item)
                                ) : (
                                    <Text style={[styles.cellText, { color: theme.text, fontWeight: '600' }]}>
                                        {String(item[col.key as keyof T])}
                                    </Text>
                                )}
                            </View>
                        </View>
                    ))}
                </Pressable>
            );
        }

        return (
            <Pressable
                onPress={() => onRowPress?.(item)}
                style={({ pressed }) => [
                    styles.row,
                    {
                        borderBottomColor: theme.icon,
                        backgroundColor: pressed ? theme.icon : 'transparent'
                    }
                ]}
            >
                {columns.map((col, idx) => (
                    <View key={idx} style={{ flex: col.flex, width: col.width, paddingHorizontal: 8 }}>
                        {col.render ? (
                            col.render(item)
                        ) : (
                            <Text style={[styles.cellText, { color: theme.text }]} numberOfLines={1}>
                                {String(item[col.key as keyof T])}
                            </Text>
                        )}
                    </View>
                ))}
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.topBar}>
                <View style={[styles.searchWrap, { backgroundColor: theme.icon, borderColor: theme.icon }]}>
                    <Ionicons name="search" size={18} color={theme.text} style={{ marginRight: 8 }} />
                    <TextInput
                        placeholder={searchPlaceholder}
                        placeholderTextColor={theme.text + '80'}
                        style={[styles.input, { color: theme.text }]}
                        value={query}
                        onChangeText={setQuery}
                    />
                </View>
                {rightElement}
            </View>

            {isMobile ? (
                <FlatList
                    data={filteredData}
                    renderItem={renderItem}
                    keyExtractor={item => String(item.id)}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text style={{ color: theme.text, opacity: 0.6 }}>No records found</Text>
                        </View>
                    }
                />
            ) : (
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={{ minWidth: width > 800 ? '100%' : 800 }}>
                        {renderHeader()}
                        <FlatList
                            data={filteredData}
                            renderItem={renderItem}
                            keyExtractor={item => String(item.id)}
                            ListEmptyComponent={
                                <View style={styles.empty}>
                                    <Text style={{ color: theme.text, opacity: 0.6 }}>No records found</Text>
                                </View>
                            }
                        />
                    </View>
                </ScrollView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        gap: 12
    },
    searchWrap: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: 44,
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
    },
    input: { flex: 1, fontSize: 14, height: '100%' },
    header: {
        flexDirection: 'row',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    headerText: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase' },
    row: {
        flexDirection: 'row',
        paddingVertical: 16,
        borderBottomWidth: 1,
        alignItems: 'center'
    },
    cellText: { fontSize: 14 },
    empty: { padding: 40, alignItems: 'center' },
    listContent: { padding: 16, gap: 12 },
    card: {
        borderWidth: 1,
        borderRadius: 16,
        padding: 18,
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
        marginBottom: 4,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16
    },
    cardLabel: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    cardValue: {
        alignItems: 'flex-end',
    }
});
