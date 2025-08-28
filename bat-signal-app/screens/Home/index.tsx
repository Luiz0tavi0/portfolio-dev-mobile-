import { Text, View } from "react-native";
import { BatButton } from "../../src/components/BatButton";
import styles from "./HomeStyles";

interface HomeProps {
    onOpenForm: () => void;
};

function HomeScreen({ onOpenForm }: HomeProps) {
    return (
        <View style={styles.centered}>
            <BatButton handler={onOpenForm} textButton="activate bat signal"/>
        </View>
    );
}
export default HomeScreen