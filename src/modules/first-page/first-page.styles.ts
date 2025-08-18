import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    main: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#B0C4DE'
    },
    container: {
        justifyContent: "center",
        alignItems: "center",
        gap: 100,
        width: 335, 
        height: 417
    },
    icon: {
        // width: "50%",
        // height: "50%",
        // paddingRight: 170,
        // marginBottom: 200
    },
    content: {
        alignItems: 'center',
        gap: 24
    },
    button: {
        width: 335,
        height: 52,
        paddingVertical: 16,
        paddingHorizontal: 24,
        backgroundColor: "#0D133F",
        gap: 8, 
        borderRadius: 1234,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    iconImage: {
        width: 160,
        height: 160
    }
})