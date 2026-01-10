import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";

export type Option = { label: string; value: string };
export function SettingsRow({
  icon,
  title,
  value,
  onPress,
  isLast,
  right,
  disabledPress = false,
  showChevron = true,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
  onPress?: () => void;
  isLast: boolean;

  right?: React.ReactNode;
  disabledPress?: boolean;
  showChevron?: boolean;
}) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <Pressable
      disabled={disabledPress}
      onPress={disabledPress ? undefined : onPress}
      style={({ pressed }) => [
        styles.row,
        { opacity: pressed && !disabledPress ? 0.85 : 1 },
      ]}
    >
      <View style={[styles.leftIconWrap, { backgroundColor: theme.icon + "22" }]}>
        <Ionicons name={icon} size={18} color={theme.tabIconSelected} />
      </View>

      <View style={styles.middle}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {title}
        </Text>
      </View>

      <View style={styles.right}>
        {}
        {right ? (
          right
        ) : (
          <>
            {!!value && (
              <Text style={[styles.value, { color: theme.icon }]} numberOfLines={1}>
                {value}
              </Text>
            )}
            {showChevron && (
              <Ionicons name="chevron-forward" size={18} color={theme.icon} />
            )}
          </>
        )}
      </View>

      {!isLast && <View style={[styles.divider, { backgroundColor: theme.icon + "22" }]} />}
    </Pressable>
  );
}

export function SelectSheet({
  open,
  title,
  options,
  selected,
  onSelect,
  onClose,
}: {
  open: boolean;
  title: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />

      <View style={[styles.sheet, { backgroundColor: theme.background, borderColor: theme.icon + "22" }]}>
        <View style={styles.sheetHeader}>
          <Text style={[styles.sheetTitle, { color: theme.text }]}>{title}</Text>

          <Pressable onPress={onClose} hitSlop={10}>
            <Ionicons name="close" size={22} color={theme.text} />
          </Pressable>
        </View>

        {options.map((opt) => {
          const active = opt.value === selected;

          return (
            <Pressable
              key={opt.value}
              onPress={() => onSelect(opt.value)}
              style={({ pressed }) => [
                styles.optionRow,
                {
                  borderColor: theme.icon + "22",
                  backgroundColor: active ? theme.icon + "22" : "transparent",
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.optionText, { color: theme.text }]}>{opt.label}</Text>
              {active ? (
                <Ionicons name="checkmark" size={20} color={theme.tabIconSelected} />
              ) : (
                <View style={{ width: 20 }} />
              )}
            </Pressable>
          );
        })}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 58,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },

  leftIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  middle: { flex: 1, minWidth: 0 },

  title: { fontSize: 16, fontWeight: "700" },

  right: { flexDirection: "row", alignItems: "center" },

  value: { fontSize: 14, fontWeight: "600", marginRight: 8 },

  divider: {
    position: "absolute",
    left: 14 + 38 + 12,
    right: 14,
    bottom: 0,
    height: 1,
  },

  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)" },

  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderTopWidth: 1,
    padding: 16,
  },

  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  sheetTitle: { fontSize: 18, fontWeight: "900" },

  optionRow: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  optionText: { fontSize: 15, fontWeight: "700" },
});
