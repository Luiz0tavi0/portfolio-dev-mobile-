import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: { height: '100%' },
    containerForm: {
        alignItems: 'center',
        width: '75%',
        backgroundColor: 'rgba(255,255,255,0.8)',
        marginBottom: 25,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 10,
        paddingBottom: 10
    },
    backgroundShadow: {
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
    },
});

export default styles