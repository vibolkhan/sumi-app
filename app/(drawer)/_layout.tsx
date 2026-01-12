import { useTheme } from "@/context/ThemeContext";
import { Drawer } from "expo-router/drawer";

import { Colors } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";

function DrawerContent() {
  const { colorScheme } = useTheme();
  const theme = Colors[colorScheme];

  return (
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
          title: "Dashboard",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "grid" : "grid-outline"} color={color} size={24} />
          ),
        }}
      />

      {/* --- INVENTORY --- */}
      <Drawer.Screen
        name="inventory/products"
        options={{
          title: "Products",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "cube" : "cube-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="inventory/warehouses"
        options={{
          title: "Warehouses",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "business" : "business-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="inventory/stock"
        options={{
          title: "Stock / Inventory",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "barcode" : "barcode-outline"} color={color} size={24} />
          ),
        }}
      />

      {/* --- PURCHASING --- */}
      <Drawer.Screen
        name="purchasing/suppliers"
        options={{
          title: "Suppliers",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "people" : "people-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="purchasing/catalog"
        options={{
          title: "Shop Catalog",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "list" : "list-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="purchasing/checkout"
        options={{
          title: "Cart / Checkout",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "cart" : "cart-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="purchasing/orders"
        options={{
          title: "Purchase Orders",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "document-text" : "document-text-outline"} color={color} size={24} />
          ),
        }}
      />

      {/* --- ACCOUNTING --- */}
      <Drawer.Screen
        name="accounting/coa"
        options={{
          title: "Chart of Accounts",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "book" : "book-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="accounting/journal"
        options={{
          title: "Journal Entries",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "journal" : "journal-outline"} color={color} size={24} />
          ),
        }}
      />
      <Drawer.Screen
        name="accounting/reports"
        options={{
          title: "Reports",
          drawerIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "analytics" : "analytics-outline"} color={color} size={24} />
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
    </Drawer>
  );
}

export default function DrawerLayout() {
  return <DrawerContent />;
}

