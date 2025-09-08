import React from 'react';
import { View, Text } from 'react-native';
import StarRating from '../StarRate';
import { COLORS } from '../../constants';
import { Skills } from '../../Screens/Skills';

interface RowSkillProps extends Skills {
    size?: number;
}

const RowSkill = ({ skillName, value, size = 24 }: RowSkillProps) => {

    const starValue = (value / 100) * 5;

    return (
        <View style={{
            flexDirection: 'row',
            gap: 1,
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: 4
        }}>
            <Text style={
                { fontSize: size || 24, flex: 1, color: COLORS.labelColor }
            }>{skillName}</Text>

            <View style={{ flexDirection: 'row', gap: 2 }}>
                {Array.from({ length: 5 }).map((_, idx) => {
                    const currentStarValue = starValue - idx;
                    let percentage = 0;

                    if (currentStarValue >= 1)
                        percentage = 100;
                    else if (currentStarValue > 0)
                        percentage = currentStarValue * 100;

                    return (
                        <StarRating
                            key={`starRating-${idx}`}
                            percentage={percentage}
                            size={size}
                        />
                    );
                })}
            </View>
        </View>
    );
};

export default RowSkill;