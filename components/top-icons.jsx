import { Image, StyleSheet, View } from "react-native"

const Icons = ({style, iconImage, iconImageStyle}) => {
    return (
        <View style={[styles.IconContainer, {...style}]}>
            <Image source={iconImage} style={[styles.iconImage, {...iconImageStyle}]} />
        </View>
    )
}

export default Icons

const styles = StyleSheet.create ({
    IconContainer : {
        height: 44, 
        width: 44, 
        borderRadius: 50, 
        alignSelf: "center", 
        backgroundColor: "#F7F7F9", 
        flexDirection: "row", 
        justifyContent: "center",
    },

    iconImage : {
        width: 24, 
        height: 24, 
        alignSelf: "center"
    }
})