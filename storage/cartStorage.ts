import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const KEY = "APP_CART_V1";

export async function getCartJSON<T>(): Promise<T | null> {
  try {
    if (Platform.OS === "web") {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as T) : null;
    }
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function setCartJSON(value: unknown): Promise<void> {
  const raw = JSON.stringify(value);
  if (Platform.OS === "web") {
    localStorage.setItem(KEY, raw);
    return;
  }
  await AsyncStorage.setItem(KEY, raw);
}

export async function clearCartJSON(): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.removeItem(KEY);
    return;
  }
  await AsyncStorage.removeItem(KEY);
}
