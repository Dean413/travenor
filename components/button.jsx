import { StyleSheet, Text, TouchableOpacity, useWindowDimensions } from "react-native"

const Button = ({buttonText, style, navigate, disabled}) => {
    const {width, height} = useWindowDimensions()
    return (
        <TouchableOpacity onPress={navigate} disabled={disabled} style={[styles.container, {width: width/1.1, ...style}]}>
            <Text style={styles.text}>
                {buttonText}
            </Text>
        </TouchableOpacity>
    )
}

export default Button

const styles = StyleSheet.create({
    container : {
        backgroundColor: "#24baec",  
        height: 56, 
        justifyContent: "center", 
        alignItems: "center", 
        marginTop: 80, borderRadius: 16,
    },

    text: {
        color: "white",
        fontFamily: "sfuidisplay",
        fontSize: 16
    }
})