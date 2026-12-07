import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { color } from "@/theme";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: color.surface },
          headerTintColor: color.textPrimary,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: color.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "SEN 313 UI Lab" }} />
        <Stack.Screen name="task-1" options={{ title: "Task 1: Lists" }} />
        <Stack.Screen name="task-2" options={{ headerShown: false }} />
        <Stack.Screen name="task-3" options={{ title: "Task 3: Shadows" }} />
        <Stack.Screen name="task-4" options={{ title: "Task 4: Tokens" }} />
      </Stack>
    </SafeAreaProvider>
  );
}
