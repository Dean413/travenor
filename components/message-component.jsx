import { Ionicons } from '@expo/vector-icons'
import { Image, StyleSheet, Text, View } from 'react-native'

const MessagesComponent = ({name, message, image, status, time}) => {
  return (
    <View style={styles.container1}>
        <View style={styles.container2}>
            <Image source={image} style={styles.image} />
            <View>
                <View style={{flexDirection: "row", width: "90%", justifyContent: "space-between"}}>
                    <Text style={{fontFamily: "sfuidisplay", lineHeight: 28, fontSize: 18}}>{name} </Text>
                    <Text style={{fontFamily: "sfuilight", color: "#7D848D", fontSize: 12}}>{status == "sent" ? <Ionicons name="checkmark-outline" size={20} color="#7D848D"/> : <Ionicons name="checkmark-done-outline" size={20} color="#19B000"/>}{time}</Text>
                </View>
                <Text style={{fontFamily: "sfuilight", fontSize: 14, color: "#7D848D"}}>{message}</Text>
            </View>
            
        </View>
    </View>
  )
}

export default MessagesComponent

const styles = StyleSheet.create({
    image : {
        width: 55,
        height: 57
    },

    container1: {
        width: "90%",
        marginHorizontal: "auto"
    },

    container2: {
        flexDirection: "row",
        gap: 6,
        marginBottom: 18
    }

})