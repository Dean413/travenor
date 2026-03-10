import { router } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useState } from "react"
import { Alert, Keyboard, TouchableWithoutFeedback, useWindowDimensions } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"
import ReusableForms from "../../components/reusable-input-fields"
import { supabase } from "../../utils/travel-api"



const ForgotPassword = () => {
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    const resetEmail = async()=>{
        if (!email) {
            Alert.alert("Enter email address")
            return
        }

        if (!isValidEmail(email)) {
            Alert.alert("please enter a valid email address")
            return
        }

        setLoading(true)
        const {error} = await supabase.auth.resetPasswordForEmail(email)
        if (error) {
            setLoading(false)
            Alert.alert("something went wrong, please try again", error.message)
            return
        }
        Alert.alert("otp has been sent to your email")
        router.replace({
            pathname: "/otp-verification",
            params: {email}
        })
    }
    const {width, height} = useWindowDimensions()
    return (
       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
            <StatusBar style="dark" />
            <BackButton />
            <ReusableForms 
                signingContainerStyle={{marginBottom: 85}}
                signingHeaderStyle={{marginBottom: 8}}
                value3={email}
                onchangeValue3Text={(text) => setEmail(text)}
                style1={{display: "none", }}
                style2={{marginBottom: 0, marginTop: 40}}
                buttonText={loading ? "Sending..." : "Send Otp"}
                forgotPassWordPageStyle={{display: "none"}}
                buttonStyle={{marginTop: 0, opacity: loading ? 0.5 : 1}}
                disabled={loading}
                signingHeader="Forgot password" 
                buttonAction={()=> resetEmail()}
                signingHeaderText="Enter your email address to reset your account" 
            />  
            
        </SafeAreaView>
        </TouchableWithoutFeedback>
    )
}

export default ForgotPassword

