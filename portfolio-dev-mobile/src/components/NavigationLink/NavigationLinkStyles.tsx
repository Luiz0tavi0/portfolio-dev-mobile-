import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

export const styles = StyleSheet.create({
    container: {
        textAlign: 'center',
        justifyContent: 'center',
        padding: 8,
        marginBottom: 15,
        backgroundColor: COLORS.backgroundTextColor,
        borderRadius: 5
    },
    text: { fontSize: 18, color: 'purple' }
});