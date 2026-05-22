import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="user-signin" />
      <Stack.Screen name="admin-signin" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="all-products" />
      <Stack.Screen name="checkout" />
    </Stack>
  );
}
