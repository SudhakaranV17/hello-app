import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  Text,
  View,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
// import { Image } from "expo-image";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import { useSocialAuth } from "../hooks/useSocialAuth";
import * as WebBrowser from "expo-web-browser";
import { useAuth } from "@clerk/expo";

WebBrowser.maybeCompleteAuthSession();

// const { width, height } = Dimensions.get("window");

const AuthScreen = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const { signInWithGoogle, loadingStrategy } = useSocialAuth();

  if (!isLoaded || isSignedIn) {
    return (
      <View className="flex-1 bg-surface-dark items-center justify-center">
        <ActivityIndicator size="large" color="#fa4261" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-surface-dark">
      {/* todo: animated orbs */}
      <View className="absolute inset-0 overflow-hidden"></View>
      <SafeAreaView className="flex-1">
        {/* Top Section - Branding */}
        <View className="items-center pt-10 ">
          {/* <Image
            source={require("../../assets/images/logo.png")}
            style={{
              width: 100,
              height: 100,
              marginVertical: -20,
            }}
            contentFit="contain"
          /> */}
          <View className=" w-26 h-26 items-center justify-center">
            <Ionicons name="chatbubble" size={40} color="#fa4261" />
            <Text className="text-2xl italic text-primary font-serif uppercase">
              HelloChat
            </Text>
          </View>
        </View>
        {/* Headline */}
        <View className="mt-36 items-center">
          <FontAwesome6 name="people-arrows" size={140} color="#fa4261" />
          <Text
            className="text-4xl font-bold text-foreground text-center
font-sans"
          >
            Connect & Chat
          </Text>
          <Text
            className="text-3xl font-bold text-primary
font-mono"
          >
            Seamlessly
          </Text>
        </View>
        {/* auth buttons */}
        <View className="flex-row gap-4 mt-10">
          {/* GOOGLE BTN */}
          <Pressable
            className="flex-1 flex-row items-center justify-center gap-2
Ibg-white/95 py-4 rounded-2xl active: scale-[0.97]"
            disabled={!!loadingStrategy}
            onPress={() => signInWithGoogle()}
          >
            {/* <Image
source={require("../../assets/images/google.png")}
style={{ width: 20, height: 20 }}
contentFit="contain"
/> */}
            <View className="bg-white rounded-full px-6 py-3 w-52 h-fit flex flex-row gap-2 items-center justify-center">
              {!!loadingStrategy ? (
                <ActivityIndicator size={"small"} color={"#1a1a1a"} />
              ) : (
                <>
                  <Ionicons name="logo-google" size={20} color="#fa4261" />
                  <Text className="text-gray-900 font-semibold text-md">
                    Sign in with Google
                  </Text>
                </>
              )}
            </View>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default AuthScreen;
