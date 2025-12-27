import { Apartments } from "@/constants";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import NearYouCard from "./nearYouCard";

interface NearYouProps {
  apartments: typeof Apartments;
}

const NearYou = ({ apartments }: NearYouProps) => {
  return (
    <View className="flex-1 gap-5 mt-5">
      <Text className="text-sm font-PoppinsBold">
        Results Near You
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {apartments.map((apt) => (
          <NearYouCard key={apt.id} apartment={apt} />
        ))}
      </ScrollView>
    </View>
  );
};

export default NearYou;
