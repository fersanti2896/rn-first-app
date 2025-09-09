import React from 'react'
import { View, Text } from 'react-native'
import { HelloWorldScreen } from './src/presentation/screens/HelloWorldScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CounterScreen } from './src/presentation/screens/CounterScreen';
import { PaperProvider } from 'react-native-paper';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import Ionicons from '@react-native-vector-icons/ionicons';
import { BoxObjectModelScreen, DimensionScreen } from './src/presentation/screens';

export const App = () => {
  return (
    <PaperProvider settings={{
      icon: (props) => <Ionicons { ...props }/>
    }}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* <CounterScreen /> */}
        {/* <CounterM3Screen /> */}
        {/* <BoxObjectModelScreen /> */}
        <DimensionScreen />
      </SafeAreaView>
    </PaperProvider>
  )
}
