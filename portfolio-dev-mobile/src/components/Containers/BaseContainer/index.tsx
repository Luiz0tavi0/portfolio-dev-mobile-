import React, { ReactNode } from 'react';

import { styles } from './StylesBaseContainer';
import { Text, View } from 'react-native';
import Avatar from '../../Avatar';
import { NOME_DEV } from '../../../constants';

interface BaseContainerProps {
    children: ReactNode
}
const BaseContainer = ({ children }: BaseContainerProps) => {

    return (
        <View style={styles.container}>
            <View style={styles.containerHeader}>
                <Avatar size={100} />
                <Text style={styles.devName} accessibilityLabel="Developer Name">
                    {NOME_DEV}
                </Text>
            </View>
            {children}
        </View>
    )
}
export default BaseContainer;