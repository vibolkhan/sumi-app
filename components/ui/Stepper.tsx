
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface StepperProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
}

export default function Stepper({ value, onChange, min = 0, max = 9999 }: StepperProps) {
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <View style={[styles.container, { backgroundColor: theme.icon }]}>
            <Pressable
                onPress={() => value > min && onChange(value - 1)}
                style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
            >
                <Ionicons name="remove" size={20} color={theme.text} />
            </Pressable>

            <View style={styles.valueWrap}>
                <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
            </View>

            <Pressable
                onPress={() => value < max && onChange(value + 1)}
                style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
            >
                <Ionicons name="add" size={20} color={theme.text} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        height: 44,
        overflow: 'hidden'
    },
    btn: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    valueWrap: {
        paddingHorizontal: 16,
        minWidth: 50,
        alignItems: 'center'
    },
    value: { fontSize: 16, fontWeight: '700' },
});
