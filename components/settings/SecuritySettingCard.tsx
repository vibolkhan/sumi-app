import { StyleSheet, Text, View } from "react-native";

import { SettingsRow } from "@/components/settings/SettingsHelpers";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";

export default function SecuritySettingsCard() {
  const scheme = useColorScheme();
  const theme = Colors[scheme ?? "light"];


  return (
    <View style={styles.wrap}>
      <Text style={[styles.sectionLabel, { color: theme.icon }]}>SECURITY</Text>

      <View style={[styles.card, { borderColor: theme.icon + "22" }]}>
        <SettingsRow
          icon="lock-closed"
          title="Change Password"
          onPress={() => {}}
          isLast={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingTop: 12 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  card: { borderRadius: 16, overflow: "hidden", borderWidth: 1 },
});
