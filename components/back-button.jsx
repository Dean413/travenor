import { FontAwesome } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Dimensions, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const BackButton = ({prop, sideText, propContainer, propStyle, backButtonStyle, backbuttonColor, backButtonContainer, action}) => {
  const {width, height} = Dimensions.get("screen")
  return (
    <>
     <View style={{width: 44, flexDirection: "row", ...backButtonContainer}}>
      <TouchableOpacity onPress={()=> router.back()}>
        <FontAwesome name="angle-left" size={24} color= {backbuttonColor ? backbuttonColor : "black"}  style={{backgroundColor: backButtonStyle ? backButtonStyle: "#f9f8f7", textAlign: "center", borderRadius: 50, width: 44, height: 44, textAlignVertical:"center", marginLeft: 20, marginTop: 20, }} />
        
      </TouchableOpacity>

      {prop &&  (
       <View style={[styles.prop, { width: width*0.7, ...propContainer}]}>
          <Text style={[styles.propText, {...propStyle}]}>{prop}</Text>
        </View>
      )}

      {sideText && (
        <View style={styles.textContainer}>
          <Pressable onPress={action}><Text style={styles.text}>{sideText}</Text></Pressable>
        </View>
      )} 
    </View>
    </>
    
  )
}

export default BackButton

const styles = StyleSheet.create({
  textContainer: {
    marginTop: 35,
    width: 500
  },
  text: {
    color: "#FF7029",
    fontFamily: "sfuidisplay",
    fontSize: 16
  },

  prop: {
    justifyContent: "center", 
    marginHorizontal: "auto"
  },

  propText: {
    fontSize: 18, 
    color: "white", 
    textAlign: "center", 
    marginTop: 30, 
    fontFamily: "sfuimedium"
  }
})