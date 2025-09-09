
import React, { useState } from 'react'
import { View, Text } from 'react-native';
import { globalStyle } from '../theme/global.styles';
import { FAB } from 'react-native-paper';

import Icon from "@react-native-vector-icons/ionicons";

export const CounterM3Screen = () => {
    const [count, setCount] = useState(10)

    return (
        <View style={ globalStyle.container }>
            <Text style={ globalStyle.title }>{ count }</Text>

            {/* <Icon name="checkmark-outline" size={30} color="#900" />; */}

            <FAB style={globalStyle.fab}
                 onPress={() => setCount( count + 1 ) }
                 onLongPress={ () => setCount( 0 ) }
                 icon="add"
            />
        </View>
    )
}
