import React, { Dispatch, SetStateAction } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { styles } from './BatButtonStyles';
interface BatButtonProps {
    handler: Dispatch<SetStateAction<boolean>>
    textButton:string
}

export function BatButton({ handler, textButton }: BatButtonProps) {

    return <TouchableOpacity
        style={styles.batButtonContainer}
        onPress={() => { handler(prev => !prev) }}
    >
        <Text style={styles.batButtonText}>{textButton}</Text>
    </TouchableOpacity>
}