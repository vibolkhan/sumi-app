import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";

import { Colors } from "@/constants/theme";
import { CartProvider } from "@/context/CartContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native";

function DrawerContent() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme];

  return (
    <CartProvider>
      <Drawer
        screenOptions={{
          drawerActiveTintColor: theme.tabIconSelected,
          drawerInactiveTintColor: theme.tabIconDefault,
          drawerStyle: { backgroundColor: theme.background },
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
        }}
      >
        <Drawer.Screen
          name="index"
          options={{
            title: "Home",
            drawerIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "home-sharp" : "home-outline"} color={color} size={24} />
            ),
          }}
        />

        <Drawer.Screen
          name="inventory"
          options={{
            title: "Inventory",
            drawerIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "bag" : "bag-outline"} color={color} size={24} />
            ),
            headerRight: () => (
              <Pressable
                onPress={() => router.push("/(drawer)/inventory/create")}
                hitSlop={10}
                style={({ pressed }) => ({
                  marginRight: 12,
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: theme.tint,
                  opacity: pressed ? 0.85 : 1,
                  transform: pressed ? [{ scale: 0.98 }] : [],
                })}
              >
                <Ionicons name="add" size={22} color={theme.background} />
              </Pressable>
            ),
          }}
        />

        <Drawer.Screen
          name="cart"
          options={{
            title: "Cart",
            drawerIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "cart" : "cart-outline"} color={color} size={24} />
            ),
          }}
        />

        <Drawer.Screen
          name="settings"
          options={{
            title: "Settings",
            drawerIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "settings" : "settings-outline"} color={color} size={24} />
            ),
          }}
        />

        <Drawer.Screen
          name="inventory/create"
          options={{
            drawerItemStyle: { display: "none" },
            title: "New product",
            headerShown: false,
          }}
        />

        <Drawer.Screen
          name="inventory/[id]"
          options={{
            drawerItemStyle: { display: "none" },
            headerShown: false,
          }}
        />
      </Drawer>
    </CartProvider>
  );
}

export default function DrawerLayout() {
  return (
    <ThemeProvider>
      <DrawerContent />
    </ThemeProvider>
  );
}

