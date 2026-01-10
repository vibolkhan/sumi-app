import React, { useMemo, useState } from "react";
import {
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import GeneralSettingsCard from "@/components/settings/GeneralSettingsCard";
import SecuritySettingsCard from "@/components/settings/SecuritySettingCard";
import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function SettingsScreen() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme ?? "light"];

  const [profile, setProfile] = useState({
    name: "Vibol KHAN",
    role: "Duma Manager",
    avatar: "https://picsum.photos/400/300?1",
  });

  const [open, setOpen] = useState(false);
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);

  const openEdit = () => {
    setName(profile.name);
    setRole(profile.role);
    setOpen(true);
  };

  const closeEdit = () => setOpen(false);

  const onSave = () => {
    setProfile((p) => ({ ...p, name, role }));
    setOpen(false);
  };

  const inputBg = useMemo(() => theme.icon ?? "#E5E7EB", [theme.icon]);
  const placeholderColor = useMemo(() => theme.icon ?? "#9BA1A6", [theme.icon]);

  const pillBg = theme.background;
  const pillText = theme.tabIconSelected;
  const pillBorder = theme.icon;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.profileCard}>
        <View style={styles.card}>
          <Image source={{ uri: profile.avatar }} style={styles.image} />

          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
              {profile.name}
            </Text>
            <Text style={{ color: theme.text }} numberOfLines={1}>
              {profile.role}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={openEdit}
          style={({ pressed }) => [
            styles.editPill,
            {
              backgroundColor: pillBg,
              borderColor: pillBorder,
              elevation: pressed ? 4 : 8,
              transform: pressed ? [{ translateY: 1 }] : [],
              ...(Platform.OS === "web"
                ? { boxShadow: `0px ${pressed ? 4 : 8}px 12px rgba(0,0,0,${pressed ? 0.18 : 0.32})` }
                : { shadowOpacity: pressed ? 0.18 : 0.32 }),
            },
          ]}
        >
          <Text style={[styles.editPillText, { color: pillText }]}>Edit</Text>
        </Pressable>
      </View>

      <GeneralSettingsCard />
      <SecuritySettingsCard />

      <Modal visible={open} transparent animationType="slide" onRequestClose={closeEdit}>
        <Pressable style={styles.backdrop} onPress={closeEdit} />

        <View style={[styles.sheet, { backgroundColor: theme.background, borderColor: theme.icon }]}>
          <View style={styles.sheetHeader}>
            <Text style={[styles.sheetTitle, { color: theme.text }]}>Edit profile</Text>

            <Pressable onPress={closeEdit} hitSlop={10}>
              <Ionicons name="close" size={22} color={theme.text} />
            </Pressable>
          </View>

          <Text style={[styles.label, { color: theme.text }]}>Full name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter name"
            placeholderTextColor={placeholderColor}
            style={[
              styles.input,
              {
                color: theme.text,
                backgroundColor: inputBg,
                borderColor: theme.icon,
              },
            ]}
          />

          <Text style={[styles.label, { color: theme.text }]}>Role</Text>
          <TextInput
            value={role}
            onChangeText={setRole}
            placeholder="Enter role"
            placeholderTextColor={placeholderColor}
            style={[
              styles.input,
              {
                color: theme.text,
                backgroundColor: inputBg,
                borderColor: theme.icon,
              },
            ]}
          />

          <View style={styles.actions}>
            <Pressable
              onPress={closeEdit}
              style={({ pressed }) => [
                styles.secondaryBtn,
                { borderColor: theme.icon, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.secondaryText, { color: theme.text }]}>Cancel</Text>
            </Pressable>

            <View style={{ width: 12 }} />{/*  */}

            <Pressable
              onPress={onSave}
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: theme.tint, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={[styles.primaryText, { color: theme.background }]}>Save</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    padding: 12,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
    minWidth: 0,
    marginRight: 12,
  },

  image: { width: 105, height: 105, borderRadius: 12, marginRight: 12 },

  headerRow: { flexShrink: 1, minWidth: 0 },

  title: { fontSize: 18, fontWeight: "800" },

  editPill: {
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    ...(Platform.OS === "web" ? {} : {
      shadowColor: "#000",
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
    }),
  },
  editPillText: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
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
    marginBottom: 14,
  },
  sheetTitle: { fontSize: 18, fontWeight: "900" },

  label: { marginTop: 10, marginBottom: 6, fontSize: 13, fontWeight: "700" },

  input: {
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
  },

  actions: { flexDirection: "row", marginTop: 16 },

  secondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { fontSize: 14, fontWeight: "800" },

  primaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { fontSize: 14, fontWeight: "900" },
});
