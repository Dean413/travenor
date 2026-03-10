import { Feather } from "@expo/vector-icons"
import { useState } from "react"
import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from "react-native"
import Button from "./button"

const ReusableForms = ({style1, signingHeaderStyle,  disabled, value1, value2, value3, placeholder1, placeholder2, onchangeConfirmPasswordValue, confirmPasswordValue, onchangeValue1Text, onchangeValue2Text, onchangeValue3Text, onChangePasswordText, passwordValue, forgotPassWordPageStyle, buttonAction, style2, signingContainerStyle, buttonStyle, textStyle, textContent, connect, textAction, buttonText, signingHeader, signingHeaderText, existingAccount, existingAccountAction, navigate}) => {
    const {width, height} = useWindowDimensions()
    const [eye, setEye] = useState(true)
    const [eye2, setEye2] = useState(true)
    return (
        
        <View style={styles.container}>   
            <View style={[styles.SignUp, {width: width/1.5, ...signingHeaderStyle}]}>
                <Text style={{fontFamily: "sfuidisplay", fontSize: 26}}>{signingHeader}</Text>
                <Text style={{fontFamily: "sfuilight", fontSize: 16, textAlign: "center"}}>{signingHeaderText}</Text>
            </View>
            
            <View style={{alignItems: "center", ...signingContainerStyle}}>
                <View>
                    <TextInput style={[styles.formStyle, {width: width/1.15, marginBottom: 32, ...style1}]} value={value1} onChangeText={onchangeValue1Text} placeholder="First name" placeholderTextColor="gray" secureTextEntry={placeholder1 ? eye : false} returnKeyType="next" />
                    <TextInput style={[styles.formStyle, {width: width/1.15, ...style1}]} value={value2} onChangeText={onchangeValue2Text}  placeholder="Last Name"  placeholderTextColor="gray" returnKeyType="next" />
                    <TextInput style={[styles.formStyle, {width: width/1.15, marginVertical: 32, ...style2 }]} placeholder="email address" keyboardType="email-address" onChangeText={onchangeValue3Text} placeholderTextColor="gray" value={value3} returnKeyType="next" />
                    <View style={{position: "relative", ...forgotPassWordPageStyle}}>
                        <TextInput style={[styles.formStyle, {width: width/1.15, color: "black"}]}  placeholder={placeholder1 ? placeholder1 : "Password"}  onChangeText={onChangePasswordText} value={passwordValue} placeholderTextColor="gray" returnKeyType="Done" secureTextEntry={eye ? true : false}/>
                        <Pressable style={styles.eyeIconStyle} onPress={()=> setEye(!eye)}>
                            {eye ? <Feather  name="eye-off" size={24} /> : <Feather name="eye" size={24} />}
                        </Pressable>
                    </View>

                    {placeholder2 && (
                        <View style={{position: "relative", marginTop: 32, ...forgotPassWordPageStyle}}>
                            <TextInput style={[styles.formStyle, {width: width/1.15, color: "black"}]} placeholder={placeholder2}  onChangeText={onchangeConfirmPasswordValue} value={confirmPasswordValue} placeholderTextColor="gray" returnKeyType="Done" secureTextEntry={eye2 ? true : false}/>
                            <Pressable style={styles.eyeIconStyle} onPress={()=> setEye2(!eye2)}>
                                {eye2 ? <Feather  name="eye-off" size={24} /> : <Feather name="eye" size={24} />}
                            </Pressable>
                        </View>
                    )}

                    <TouchableOpacity onPress={textAction}><Text style={[styles.text3, {...textStyle}]}>{textContent}</Text></TouchableOpacity>

                    <Button disabled= {disabled} navigate={buttonAction} buttonText={buttonText}  style={{marginHorizontal: "auto", marginTop: 30, ...buttonStyle}} /> 
                    
                </View>

                <View style={{marginTop: 40}}>
                    <View style={{display: "flex", flexDirection: "row"}}>
                        <Text style={styles.text4}>{existingAccount}</Text>
                        <Pressable  onPress={navigate}><Text style={styles.text5}> {existingAccountAction}</Text></Pressable>
                    </View>
                    <Text style={styles.text6}>{connect}</Text>
                </View>
            </View>
            

            {!placeholder1 && (<View style={[styles.iconContainer, {width: width/2.3, ...forgotPassWordPageStyle}]}>
                <Pressable onPress={()=> console.log("this was pressed")}><Image source={require("../assets/images/facebook-logo.png")} style={styles.iconStyle} /></Pressable>
                <Pressable><Image source={require("../assets/images/insta-logo.png")} style={styles.iconStyle} /></Pressable>
                <Pressable><Image source={require("../assets/images/x-logo.png")} style={styles.iconStyle}  /></Pressable>
            </View>)}
        </View> 
    )
}

export default ReusableForms

const styles = StyleSheet.create({
    container: {
        // justifyContent: "center", 
        marginTop: 50,
        alignItems: "center", 
        flex: 1
    },

    SignUp : {
        display: "flex", 
        alignItems: "center", 
        height: 66, justifyContent: "space-around", 
        marginHorizontal: "auto",
        marginBottom: 40
    },

    formStyle : {
        backgroundColor: "#F7F7F9", 
        marginHorizontal: "auto", 
        height: 56,
        borderRadius: 14,
        fontFamily: "sfuilight",
        paddingLeft: 15,
        color: "black"
    },

    iconContainer: {
        display: "flex", 
        flexDirection: "row",  
        width: 172, 
        justifyContent: "space-between", 
        marginTop: 20
    },

    iconStyle: {
        width: 44,
        height: 44
    },

    text3 : {
        marginLeft: 10, 
        marginTop:16, 
        fontFamily: 'sfuilight',
        fontSize: 14,    
    },

    text4: {
        fontFamily: "sfuilight",
        fontSize: 14
    },

    text5: {
        fontFamily: "sfuimedium",
        fontSize: 14,
        color: "#FF7029"
    },

    text6: {
        fontFamily: "sfuilight",
        fontSize: 14,
        textAlign: "center", 
        marginTop: 20
    },

    eyeIconStyle : {
        position: "absolute",
        right: 10,
        top: "50%",
        transform: [{ translateY: -12 }], 
        paddingRight: 8
    }
})
