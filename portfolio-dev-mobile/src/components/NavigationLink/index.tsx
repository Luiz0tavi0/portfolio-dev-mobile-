import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

import { styles } from './NavigationLinkStyles';

interface NavigationLinkProps {
    textualLabel: string,
    onNavigateHandler: () => void
}

const NavigationLink = ({ textualLabel, onNavigateHandler }: NavigationLinkProps) => {
    return (
        <TouchableOpacity onPress={onNavigateHandler} style={styles.container} >
            <Text style={styles.text}>{textualLabel}</Text>
        </TouchableOpacity>
    )
}
export default NavigationLink