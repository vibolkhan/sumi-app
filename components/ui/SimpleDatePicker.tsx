
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface DatePickerProps {
    value: string;
    onChange: (date: string) => void;
    label?: string;
}

export default function SimpleDatePicker({ value, onChange, label }: DatePickerProps) {
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];
    const [showOptions, setShowOptions] = useState(false);

    // Simple mock: Generate next 7 days as options
    const options = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d.toISOString().split('T')[0];
    });

    return (
        <View style={styles.container}>
            {label && <Text style={[styles.label, { color: theme.text }]}>{label}</Text>}
            <Pressable
                onPress={() => setShowOptions(!showOptions)}
                style={[styles.picker, { backgroundColor: theme.icon }]}
            >
                <Text style={{ color: theme.text, flex: 1 }}>{value || 'Select Date'}</Text>
                <Ionicons name="calendar-outline" size={20} color={theme.text} />
            </Pressable>

            {showOptions && (
                <View style={[styles.options, { backgroundColor: theme.background, borderColor: theme.icon }]}>
                    {options.map(opt => (
                        <Pressable
                            key={opt}
                            onPress={() => {
                                onChange(opt);
                                setShowOptions(false);
                            }}
                            style={styles.option}
                        >
                            <Text style={{ color: theme.text, fontWeight: value === opt ? '700' : '400' }}>{opt}</Text>
                        </Pressable>
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { zIndex: 100 },
    label: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
    picker: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderRadius: 12,
        paddingHorizontal: 16
    },
    options: {
        position: 'absolute',
        top: 75,
        left: 0,
        right: 0,
        borderRadius: 12,
        borderWidth: 1,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        padding: 8
    },
    option: { paddingVertical: 12, paddingHorizontal: 16 },
});
