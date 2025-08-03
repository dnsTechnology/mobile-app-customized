import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";

export default function RootLayout() {
  return (
    <>
      {/* Improve StatusBar for light text on colored header */}
      <StatusBar backgroundColor="#597ED5" barStyle="light-content" />

      <View style={{ flex: 1 }}>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#597ED5" },
            headerTintColor: "#f8fafc",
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
      </View>
    </>
  );
}
