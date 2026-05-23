import { Text, View, StyleSheet, Image } from "react-native";
import React from "react";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import {
  useFonts,
  Roboto_400Regular,
  Roboto_500Medium,
} from "@expo-google-fonts/roboto";

export default function Index() {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
  });

  const router = useRouter();

  useEffect(() => {
    if (!fontsLoaded) return;

    const timer = setTimeout(() => {
      router.replace("/singin");
    }, 3000);

    return () => clearTimeout(timer);
  }, [fontsLoaded, router]);

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image
          source={require("../assets/images/OBJECTS.png")}
          style={styles.Image}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageWrapper: {
    width: 300,
    height: 300,
    borderRadius: 150,
    overflow: "hidden",
    borderTopLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  Image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2b0045",
  },
});
