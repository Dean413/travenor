import { StyleSheet, Text, TextInput, View } from "react-native"

const Input = ({placeholder, icon, inputContainerStyle, onChange, inputStyle, iconStyle, value, firstNameValue, lastNameValue, emailValue}) => {
  return (
    <View style={[styles.inputContainer, {...inputContainerStyle}]}>
      <TextInput onChangeText={onChange} placeholder={placeholder} value={value} style={[styles.input, {...inputStyle}]} placeholderTextColor="#7D848D" />
      {icon && (
        <Text style={[styles.icon, {...iconStyle}]}>{icon}</Text>
      )}
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
 

 
  input :{
    backgroundColor: "#F7F7F9",
    width: "90%",
    marginHorizontal: "auto",
    height: 48,
    borderRadius: 16,
    paddingLeft: 50,
    fontFamily: "sfuilight"
  },

  icon: {
    position: "absolute",
    top: 12,
    left: 30
    
  },

  inputContainer: {
    position: "relative",
    marginBottom: 20
  },
})