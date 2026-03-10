import { Image, StyleSheet, Text, View } from 'react-native'

const NotificationCard = ({header, message, image}) => {
  return (
    <View style={styles.container}>
        <Image source={image} style={styles.image} />
        <View>
           <Text style={styles.header}>{header}</Text>
            <Text style={styles.message}>{message}</Text> 
        </View>
    </View>
  )
}

export default NotificationCard

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        gap: 12,
        // marginBottom: 10,
        // paddingBottom: 20,
        marginLeft: 20,
        // backgroundColor: "pink",
    },

    image: {
        height: 58,
        width: 48,
        marginTop: 2
    },

    header: {
        fontFamily: "sfuidisplay",
        marginBottom: 4,
        fontSize: 18
    },

    message: {
        fontFamily: "sfuimedium",
        fontSize: 14,
        paddingBottom: 10
    }
})