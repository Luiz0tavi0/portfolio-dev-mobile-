import { Text, View } from "react-native"
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import BaseContainer from '../../components/Containers/BaseContainer'
import NavigationLink from "../../components/NavigationLink";
import React, { useState } from "react";
import RowSkill from "../../components/RowSkill";

type SkillsScreenNavigationProps = StackNavigationProp<RootStackParamList, "skills">;

export interface Skills {
    skillName: string;
    value: number;
}

const SkillsScreen = () => {

    const [allSkills, _] = useState<Skills[]>(
        [
            { skillName: "Python", value: 75 },
            { skillName: "CSS", value: 52 },
            { skillName: "Javascript", value: 35 },
            { skillName: "Typescript", value: 25 },
            { skillName: "SQL", value: 25 },

        ]
    )
    const navigation = useNavigation<SkillsScreenNavigationProps>();


    const navigateToHome = () => navigation.navigate('home');
    return (
        <BaseContainer>
            <View style={{ width: '80%' }}>
                {
                    allSkills.map(({ skillName, value }: Skills, idx) => {
                        return <RowSkill key={`row-skill_${idx}`} skillName={skillName} value={value} size={24} />
                    })
                }
            </View>
            <NavigationLink
                textualLabel="HOME 🔙"
                onNavigateHandler={navigateToHome}
            />
        </BaseContainer>
    )

}

export default SkillsScreen;