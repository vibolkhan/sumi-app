import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useRef, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View, ViewStyle } from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  style?: ViewStyle;
}

export default function SearchBarWithScan({ value, onChangeText, style }: SearchBarProps) {
  const inputRef = useRef<TextInput>(null);
  const [open, setOpen] = useState(false);
  const [scanned, setScanned] = useState(false);

  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const [permission, requestPermission] = useCameraPermissions();

  const openScanner = async () => {
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) return;
    }
    setScanned(false);
    setOpen(true);
  };

  const closeScanner = () => setOpen(false);

  return (
    <>
      {/* Search bar */}
      <View
        style={[
          styles.bar,
          {
            borderColor: theme.icon + "33",
            backgroundColor: theme.background,
          },
          style,
        ]}
      >
        <Ionicons name="search" size={18} color={theme.icon} />

        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder="Search product..."
          placeholderTextColor={theme.icon}
          style={[styles.input, { color: theme.text }]}
          returnKeyType="search"
        />

        <Pressable onPress={openScanner} hitSlop={10} style={styles.iconBtn}>
          <Ionicons name="scan" size={22} color={theme.tabIconSelected} />
        </Pressable>
      </View>

      {/* Scanner modal */}
      <Modal visible={open} animationType="slide" onRequestClose={closeScanner}>
        <View style={[styles.scannerWrap, { backgroundColor: "#000" }]}>
          <View
            style={[
              styles.scannerHeader,
              {
                backgroundColor: theme.background,
                borderBottomColor: theme.icon + "22",
              },
            ]}
          >
            <Text style={[styles.headerTitle, { color: theme.text }]}>Scan barcode</Text>

            <Pressable onPress={closeScanner} hitSlop={10}>
              <Ionicons name="close" size={24} color={theme.text} />
            </Pressable>
          </View>

          <CameraView
            style={StyleSheet.absoluteFillObject}
            barcodeScannerSettings={{
              barcodeTypes: ["ean13", "ean8", "code128", "qr"],
            }}
            onBarcodeScanned={(result) => {
              if (scanned) return;
              setScanned(true);
              onChangeText?.(result.data);
              setOpen(false);
              requestAnimationFrame(() => inputRef.current?.focus());
            }}
          />

          {/* overlay */}
          <View style={styles.overlay}>
            <View style={[styles.frame, { borderColor: theme.tint }]} />
            <Text style={[styles.hint, { color: theme.background }]}>
              Align code inside the box
            </Text>
          </View>

          {scanned && (
            <Pressable
              onPress={() => setScanned(false)}
              style={[
                styles.rescanBtn,
                { backgroundColor: theme.background, borderColor: theme.icon + "33" },
              ]}
            >
              <Text style={[styles.rescanText, { color: theme.text }]}>Tap to scan again</Text>
            </Pressable>
          )}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginLeft: 12,
    marginRight: 12,
    marginTop: 12,
  },
  input: { flex: 1, height: "100%" },
  iconBtn: { paddingLeft: 6 },

  scannerWrap: { flex: 1 },
  scannerHeader: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 2,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 16, fontWeight: "800" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    width: "74%",
    height: 220,
    borderWidth: 2,
    borderRadius: 16,
    backgroundColor: "transparent",
  },
  hint: { marginTop: 16, fontWeight: "800" },

  rescanBtn: {
    position: "absolute",
    bottom: 28,
    alignSelf: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  rescanText: { fontWeight: "900" },
});
