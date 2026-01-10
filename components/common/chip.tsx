import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  onClose?: () => void; // show close "x" icon if provided
  iconLeft?: keyof typeof Ionicons.glyphMap; // optional left icon
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
};

export default function Chip({
  label,
  selected = false,
  onPress,
  onClose,
  iconLeft,
  disabled = false,
  style,
  testID,
}: Props) {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const bg = selected ? theme.tint : theme.icon + "22";
  const border = selected ? theme.tint : theme.icon + "33";
  const text = selected ? theme.background : theme.text;

  return (
    <Pressable
      testID={testID}
      disabled={disabled || !onPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: bg,
          borderColor: border,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {iconLeft && (
        <Ionicons
          name={iconLeft}
          size={16}
          color={text}
          style={{ marginRight: 6 }}
        />
      )}

      <Text style={[styles.label, { color: text }]} numberOfLines={1}>
        {label}
      </Text>

      {!!onClose && (
        <Pressable
          onPress={onClose}
          hitSlop={10}
          style={({ pressed }) => [{ marginLeft: 8, opacity: pressed ? 0.7 : 1 }]}
        >
          <Ionicons name="close" size={16} color={text} />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    borderWidth: 1,
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  label: {
    fontSize: 13,
    fontWeight: "800",
    maxWidth: 220,
  },
});
