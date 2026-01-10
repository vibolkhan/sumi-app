import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

export default function HeaderBackButton() {
  const navigation = useNavigation<any>();
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  // Only show when there's somewhere to go back to
  if (!navigation?.canGoBack?.()) return null;

  return (
    <Pressable
      onPress={() => router.back()}
      style={{ paddingHorizontal: 12, paddingVertical: 6 }}
      hitSlop={10}
    >
      <Ionicons name="arrow-back" size={24} style={[{ color: theme.text }]} />
    </Pressable>
  );
}
