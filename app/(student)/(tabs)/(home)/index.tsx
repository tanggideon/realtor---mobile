import NearYou from "@/components/HomeComponents/NearYou";
import Recommended from "@/components/HomeComponents/Recommended";
import { Apartments } from "@/constants";
import { useHeaderHeight } from "@react-navigation/elements";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DATA = Apartments;
const SUGGESTIONS = [
  {id:1, name: 'Apartment'},
  {id:2, name: 'Hostel'},
  {id:3, name: 'Homestel'},
  {id:4, name: 'Studio'},
  {id:5, name: 'Live-in'},
  {id:6, name: 'Housekeep'}
]

const HomeScreen = () => {
  const headerHeight = useHeaderHeight();
  return (
    <ScrollView className="bg-white h-full pt-4 px-4" style={{ paddingTop: headerHeight }}>
      <View className="flex flex-col gap-0 py-2">
        <Text className="text-xs text-gray-600 font-PoppinsBold">Quick Suggestions</Text>
        <ScrollView className="flex flex-row gap-2 mt-2" horizontal showsHorizontalScrollIndicator={false}>
          {SUGGESTIONS.map((item) => (
            <TouchableOpacity key={item.id} className="bg-blue-100 rounded-lg p-2 mr-3">
              <Text className="text-xs font-PoppinsBold">{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <Recommended apartments={DATA}/>
      <NearYou apartments={DATA} />
      
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
