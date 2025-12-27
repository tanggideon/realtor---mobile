import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

const RecommendedCard = ({ apartment }: any) => {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View
        style={{ transform: [{ scale }] }}
        className="relative w-60 h-72 rounded-md mr-5 overflow-hidden"
      >
        <Image
          source={apartment?.image}
          className="absolute inset-0 w-full h-full"
          resizeMode="cover"
        />

        <BlurView
          intensity={30}
          tint="dark"
          className="absolute inset-0"
        />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          className="absolute inset-0"
        />
        <View className="absolute bottom-4 left-4 right-4">
          <Text className="text-white font-PoppinsBold text-md">
            {apartment?.name}
          </Text>
          <Text className="text-gray-200 text-xs mt-1">
            {apartment?.location}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
};

export default RecommendedCard;
