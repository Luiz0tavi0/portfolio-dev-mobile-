import React from 'react';
import { Text, View, TouchableOpacity, Linking } from 'react-native';
import { styles } from './ContactRowStyles';
import { openLink } from './actions';

type ContactRowProps = {
    link: string,
    name: string,
    icon: React.ReactElement
}
export function ContactRow({ icon, link, name }: ContactRowProps) {
    return (
        <TouchableOpacity onPress={() => openLink(link)}>
            <View style={styles.container}>
                {icon}
                <Text style={styles.label}>{name}</Text>
            </View>
        </TouchableOpacity>
    );
}