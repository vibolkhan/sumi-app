
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet, Text, View
} from 'react-native';

interface FormDialogProps {
    visible: boolean;
    onClose: () => void;
    title: string;
    onSave?: () => void;
    saveLabel?: string;
    children: React.ReactNode;
}

export default function FormDialog({
    visible,
    onClose,
    title,
    onSave,
    saveLabel = "Save",
    children
}: FormDialogProps) {
    const { colorScheme } = useTheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <Pressable style={styles.backdrop} onPress={onClose} />
                <View style={[styles.dialog, { backgroundColor: theme.background, borderColor: theme.icon }]}>
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
                        <Pressable onPress={onClose} hitSlop={10}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </Pressable>
                    </View>

                    <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 24 }}>
                        {children}
                    </ScrollView>

                    <View style={[styles.footer, { borderTopColor: theme.icon }]}>
                        <Pressable
                            onPress={onClose}
                            style={[styles.btn, { borderColor: theme.icon, borderWidth: 1 }]}
                        >
                            <Text style={{ color: theme.text }}>Cancel</Text>
                        </Pressable>
                        <Pressable
                            onPress={onSave}
                            style={[styles.btn, styles.primaryBtn, { backgroundColor: theme.tint }]}
                        >
                            <Text style={styles.primaryBtnText}>{saveLabel}</Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    dialog: {
        margin: 20,
        marginTop: 80,
        borderRadius: 20,
        borderWidth: 1,
        flex: 1,
        maxHeight: '80%',
        overflow: 'hidden',
        alignSelf: 'center',
        width: Platform.OS === 'web' ? 500 : '90%',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
    },
    title: { fontSize: 20, fontWeight: '800' },
    body: { paddingHorizontal: 20 },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 20,
        gap: 12,
        borderTopWidth: 1,
    },
    btn: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
        minWidth: 100,
        alignItems: 'center'
    },
    primaryBtn: {},
    primaryBtnText: { color: '#fff', fontWeight: '700' },
});
