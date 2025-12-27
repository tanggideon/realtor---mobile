import { Apartments } from '@/constants'
import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import RecommendedCard from './recommendedCard'


interface RecommendedProps {
    apartments: typeof Apartments
}

const Recommended = ({ apartments }: RecommendedProps) => {
  return (
    <View className='flex-1 flex flex-col gap-5'>
      <Text className='text-sm font-PoppinsBold'>Recommended</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className='flex flex-row gap-4'>
        {apartments.map((apt) => (
          <RecommendedCard key={apt.id} apartment={apt} />
        ))
        }

      </ScrollView>
    </View>
  )
}

export default Recommended

const styles = StyleSheet.create({})