import { View } from "react-native";
import styles from "./HomeStyles";
import { EMAIL, GITHUB_USERNAME, LINKEDIN_USERNAME, PHONE_NUMBER } from "../../constants";
import { ContactRow } from "../../components/ContactRow";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import BaseContainer from "../../components/Containers/BaseContainer";
import NavigationLink from "../../components/NavigationLink";

type HomeScreenNavigationProps = StackNavigationProp<RootStackParamList, "home">;

const HomeScreen = () => {
    const navigation = useNavigation<HomeScreenNavigationProps>();

    const navigateToSkills = () => navigation.navigate('skills');

    return (
        <BaseContainer>
            <View style={styles.contactContainer}>
                <ContactRow
                    icon={<FontAwesome name="linkedin" size={24} color="#0077B5" />}
                    name="LINKEDIN"
                    link={LINKEDIN_USERNAME}
                />
                <ContactRow
                    icon={<FontAwesome name="github" size={24} color="#000000" />}
                    name="GITHUB"
                    link={GITHUB_USERNAME}
                />
                <ContactRow
                    icon={<MaterialIcons name="email" size={24} color="#D44638" />}
                    name="E-MAIL"
                    link={`mailto:${EMAIL}`}
                />
                <ContactRow
                    icon={<MaterialIcons name="phone" size={24} color="#25D366" />}
                    name="TELEFONE"
                    link={`tel:${PHONE_NUMBER}`}
                />
            </View>
            <NavigationLink
                textualLabel="Ver Skills ➡"
                onNavigateHandler={navigateToSkills}
            />
        </BaseContainer>
    );
};

export default HomeScreen;