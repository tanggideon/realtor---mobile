import React, { useRef } from "react";
import {
    Animated,
    Image,
    Pressable,
    Text,
    View,
} from "react-native";

const NearYouCard = ({ apartment }: any) => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View
        style={{ transform: [{ scale }] }}
        className="flex-1 h-72 rounded-md mb-5 overflow-hidden bg-blue-100"
      >
        <View className="w-full h-[70%]">
            <Image
            source={apartment?.image}
            className="w-full h-full"
            />

        </View>
        <View className="p-3">
            <View className="flex justify-between items-center flex-row">

                <Text className="text-gray-600 font-PoppinsBold text-md">
                    {apartment?.name}
                </Text>
                <Text className="font-PoppinsBold text-blue-700">$ {apartment?.price}</Text>
            </View>
          {apartment?.location && (
            <Text className="text-gray-300 text-xs mt-1">
              {apartment.location}
            </Text>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
};

export default NearYouCard;
