import React from 'react';
import { View } from 'react-native';
import { Svg, Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { COLORS } from '../../constants';

interface StarRatingProps {
    percentage: number; // 0 a 100
    size?: number;
    style?: object;
}

const StarRating = ({
    percentage,
    size = 24,
    style = {}
}: StarRatingProps) => {
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    const gradientId = `starGradient-${Math.random()}`;

    return (
        <View style={[{ width: size, height: size }, style]}>
            <Svg width={size} height={size} viewBox="0 0 24 24">
                <Defs>
                    <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <Stop
                            offset={`${clampedPercentage}%`}
                            stopColor="#FFD700"
                            stopOpacity="1"
                        />
                        <Stop
                            offset={`${clampedPercentage}%`}
                            stopColor={COLORS.backgroundTextColor}
                            stopOpacity="1"
                        />
                    </LinearGradient>
                </Defs>
                <Path
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    fill={`url(#${gradientId})`}
                    stroke="#FFD700"
                    strokeWidth="0.5"
                />
            </Svg>
        </View>
    );
};

export default StarRating;