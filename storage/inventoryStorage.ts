import AsyncStorage from "@react-native-async-storage/async-storage";

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  qty: number;
  zone: string;
};

const KEY = "inventory-items";

export async function loadInventoryItems(): Promise<InventoryItem[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as InventoryItem[];
  } catch {
    return [];
  }
}

export async function saveInventoryItems(items: InventoryItem[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
