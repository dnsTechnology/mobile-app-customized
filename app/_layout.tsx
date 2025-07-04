import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#597ED5" },
          headerTintColor: "#f8fafc",
          // contentStyle: { backgroundColor: "#f1f5f9" },
          animation: "slide_from_right",
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="admin/page" options={{ title: "Admin" }} />
        <Stack.Screen
          name="delivery/page"
          options={{ title: "Delivery Login" }}
        />
        <Stack.Screen name="user" options={{ title: "User" }} />
      </Stack>
    </>
  );
}
