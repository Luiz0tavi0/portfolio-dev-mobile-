import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 5,
        borderWidth: 1,
        borderColor: COLORS.mainColor,
        gap: 10,
    },
    label: {

        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.labelColor,
        textAlign: 'center',
        justifyContent: 'center'
    }
});