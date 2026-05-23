import { Stack } from "expo-router";
import { useFonts, Roboto_400Regular, Roboto_500Medium } from "@expo-google-fonts/roboto";

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
  });

  if (!fontsLoaded) {
    return null; // or a loading spinner
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="singin" options={{ headerShown: false }} />
      <Stack.Screen name="singup" options={{ headerShown: false }} />
    </Stack>
  );
}
