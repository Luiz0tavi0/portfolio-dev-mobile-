import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: { justifyContent: "center", width: '100%', padding: 10 },
    label: { fontSize: 16, marginBottom: 2 },
    input: {
        fontSize: 18,
        textAlign: "center",
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderWidth: 2,
        backgroundColor: "rgba(255,255,255,0.7)",
        borderColor: "#231f1fff",
        borderRadius: 6,
        width: '100%',
        minWidth: 100,
    }
});