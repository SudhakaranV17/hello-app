import { Text, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const ChatsTab = () => {
  return (
    <SafeAreaView className="flex-1 ">
      <ScrollView
        className="bg-surface"
        contentInsetAdjustmentBehavior="automatic"
      >
        <Text>ChatsTab</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ChatsTab;
