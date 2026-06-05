import { useSSO } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";
import * as Linking from "expo-linking";

export const useSocialAuth = () => {
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);
  const { startSSOFlow } = useSSO();

  //GOOGLE
  const signInWithGoogle = async () => {
    if (loadingStrategy) {
      return;
    }
    console.log("user clicked sign in with google");

    setLoadingStrategy("google");
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: Linking.createURL("/sso-callback"),
      });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
      }
    } catch (error) {
      console.log(JSON.stringify(error, null, 2));
      Alert.alert("Error", "Failed to sign in with Google");
    } finally {
      setLoadingStrategy(null);
    }
  };
  return {
    signInWithGoogle,
    loadingStrategy,
  };
};
