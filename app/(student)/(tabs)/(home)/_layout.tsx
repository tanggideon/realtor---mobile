import HeaderTitle from "@/components/HomeComponents/headerTitle";
import { Stack } from "expo-router";

export default function Layout() {

  return (
    <Stack >
      <Stack.Screen name="index" options={{title: "",headerBlurEffect:"extraLight",headerTitleAlign: "left", headerTitle: () => <HeaderTitle />,   headerShown: true, headerTransparent:true, headerLargeTitle: false, }} />
    </Stack>
  );
}
