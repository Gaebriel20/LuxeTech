import { Stack } from 'expo-router';
import React from 'react';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="user-signin" />
      <Stack.Screen name="admin-signin" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="product/[id]" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="profile/personal-info" />
      <Stack.Screen name="profile/order-history" />
      <Stack.Screen name="profile/my-addresses" />
      <Stack.Screen name="profile/payment-methods" />
    </Stack>
  );
}
