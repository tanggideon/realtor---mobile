import React from 'react'
import { Text, View } from 'react-native'

const HeaderTitle = () => {
  return (
    <View className='flex flex-col '>
        <Text className='text-xs font-bold text-blue-600'>Campus</Text>
        <Text className='text-2xl font-bold'>Realtor</Text>
    </View>
  )
}

export default HeaderTitle