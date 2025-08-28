import { Text, TextInput, View } from "react-native";
import { styles } from "./InputWithLabelStyles";

interface InputWithLabelProps {
    label: string,
    placeHolder?: string,
    isNumeric?: boolean,
    height?: number
}
const InputWithLabel = ({ height = 40, label, placeHolder, isNumeric = false }: InputWithLabelProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput keyboardType={isNumeric ? "decimal-pad" : "default"}
                style={[styles.input, { height: height}]}
                placeholder={placeHolder ?? ''}
            />
        </View>
    )
}

export default InputWithLabel;