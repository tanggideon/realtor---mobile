import { Stack } from "expo-router";

export default function Layout() {

  return (
    <Stack >
      <Stack.Screen name="profile" options={{title: "Realtor", headerShown: true, headerTransparent:false, headerLargeTitle: true }} />
    </Stack>
  );
}
