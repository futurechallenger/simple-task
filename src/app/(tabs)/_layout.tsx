import AppTabs from "@/components/app-tabs";
import { Stack } from "expo-router";
import { View } from "react-native";

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <AppTabs />
    </View>
  );
}
