import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import React from "react";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { FontProvider } from "@/contexts/FontContext";
import { TaskProvider } from "@/contexts/TaskContext";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <FontProvider>
      <TaskProvider>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <AnimatedSplashOverlay />
          <Stack>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="detail"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
          <AppTabs />
        </ThemeProvider>
      </TaskProvider>
    </FontProvider>
  );
}
