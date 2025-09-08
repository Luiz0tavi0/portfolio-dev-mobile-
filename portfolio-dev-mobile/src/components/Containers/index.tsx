import React from 'react';
import { Image, View } from 'react-native';

import { styles } from './StylesAvatar';
import { AVATAR_URL } from '../../constants';

interface AvatarProps {
    size: number
}
const Avatar = ({ size }: AvatarProps) => {

    return (
        <Image
            source={{ uri: AVATAR_URL }}
            style={[styles.container, {
                width: size,
                height: size,
                borderRadius: size / 2
            }]} />
    );
}
export default Avatar;