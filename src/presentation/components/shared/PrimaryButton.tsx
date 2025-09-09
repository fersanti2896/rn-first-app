
import React from 'react'
import { Pressable, Text, StyleSheet, Platform, GestureResponderEvent } from 'react-native'

interface PrimaryButtonProps {
  label: string
  onPress?: (event: GestureResponderEvent) => void
  onLongPress?: (event: GestureResponderEvent) => void
}

export const PrimaryButton = ( data: PrimaryButtonProps ) => {
    return (
        <Pressable
            onPress={data.onPress}
            onLongPress={data.onLongPress}
            style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed
            ]}
        >
            <Text style={{ color: Platform.OS === 'android' ? 'white' : '#5856D6' }}>{data.label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: Platform.OS === 'android' ? '#5856D6' : 'white',
        paddingHorizontal: 20, 
        paddingVertical: 10,
        borderRadius: 10,
        color: 'white'
    },
    buttonPressed: {
        backgroundColor: Platform.OS === 'android' ? '#4746AB' : 'white'
    }
})