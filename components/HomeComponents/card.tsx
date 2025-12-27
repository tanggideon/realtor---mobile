import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Item {
  id: string;
  name: string;
  image: any;
  location: string;
  price: number;
}

interface CardProps {
  item?: Item;
}

const card = ({ item }: CardProps) => {
  return (
    <TouchableOpacity className='flex-1 bg-red-500'>
    <View className='bg-white mx-5 my-3 flex-1'>
        <View className='w-full h-40 bg-gray-300 mb-2 relative'>
            <Image source={item?.image} className='w-full h-40 absolute inset-0'/>
        </View>
        <View className='px-3 flex flex-col gap-2' >
            <Text className='text-gray-600 text-sm font-PoppinsSemiBold'>{item?.name}</Text>
            <View>
                <Text className='text-gray-400 text-xs font-PoppinsRegular'>{item?.location}</Text>
            </View>
            <View className='w-full flex gap-5 flex-row justify-between items-center'>
                <Text className='text-blue-600 text-sm font-PoppinsSemiBold'>${item?.price}</Text>    
                <TouchableOpacity><Text className='text-white bg-blue-400 px-5 rounded-md py-1 text-sm font-PoppinsSemiBold'>Book Now</Text></TouchableOpacity>
            </View>
        </View>
    </View></TouchableOpacity>
  )
}

export default card

const styles = StyleSheet.create({})