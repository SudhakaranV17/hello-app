import * as Sentry from "@sentry/react-native";

import { Text, ScrollView, Button } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const ChatsTab = () => {
  return (
    <SafeAreaView className="flex-1 ">
      <ScrollView
        className="bg-surface"
        contentInsetAdjustmentBehavior="automatic"
      >
        <Button
          title="Try!"
          onPress={() => {
            Sentry.captureException(new Error("First error"));
          }}
        />
        <Text className="text-white">ChatsTab</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatsTab;
