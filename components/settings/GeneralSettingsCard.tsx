import { Option, SelectSheet, SettingsRow } from "@/components/settings/SettingsHelpers";
import React, { useMemo, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";

export default function GeneralSettingsCard() {
const { mode, setMode, colorScheme } = useTheme();
const theme = Colors[colorScheme];
  const [language, setLanguage] = useState<"en" | "km">("en");
  const [currency, setCurrency] = useState<"USD" | "KHR">("USD");
  const [sheet, setSheet] = useState<null | "language" | "currency">(null);

  const languageLabel = useMemo(
    () => (language === "en" ? "English (US)" : "Khmer (KM)"),
    [language]
  );

  const currencyLabel = useMemo(
    () => (currency === "USD" ? "USD ($)" : "RIEL (៛)"),
    [currency]
  );

  const languageOptions: Option[] = [
    { label: "English (US)", value: "en" },
    { label: "Khmer (KM)", value: "km" },
  ];

  const currencyOptions: Option[] = [
    { label: "USD ($)", value: "USD" },
    { label: "RIEL (៛)", value: "KHR" },
  ];

  return (
    <View style={styles.wrap}>
      <Text style={[styles.sectionLabel, { color: theme.icon }]}>GENERAL</Text>

      <View style={[styles.card, { borderColor: theme.icon + "22" }]}>
        <SettingsRow
          icon="globe-outline"
          title="Language"
          value={languageLabel}
          onPress={() => setSheet("language")}
          isLast={false}
        />

        <SettingsRow
          icon="logo-usd"
          title="Currency"
          value={currencyLabel}
          onPress={() => setSheet("currency")}
          isLast={false}
        />

        <SettingsRow
          icon="moon"
          title="Dark Mode"
          isLast={true}
          disabledPress
          showChevron={false}
          right={
            <Switch
              value={mode === "dark"}
              onValueChange={(v) => setMode(v ? "dark" : "light")}
              trackColor={{ false: theme.icon + "33", true: theme.tint }}
              thumbColor={theme.background}
            />
          }
        />
      </View>

      <SelectSheet
        open={sheet === "language"}
        title="Select language"
        options={languageOptions}
        selected={language}
        onSelect={(v) => {
          setLanguage(v as "en" | "km");
          setSheet(null);
        }}
        onClose={() => setSheet(null)}
      />

      <SelectSheet
        open={sheet === "currency"}
        title="Select currency"
        options={currencyOptions}
        selected={currency}
        onSelect={(v) => {
          setCurrency(v as "USD" | "KHR");
          setSheet(null);
        }}
        onClose={() => setSheet(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingTop: 12 },
  sectionLabel: { fontSize: 12, fontWeight: "800", letterSpacing: 1.5, marginBottom: 10 },
  card: { borderRadius: 16, overflow: "hidden", borderWidth: 1 },
});
