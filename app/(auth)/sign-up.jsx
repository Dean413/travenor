import { router } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useState } from "react"
import { Alert, KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"
import ReusableForms from "../../components/reusable-input-fields"
import { supabase } from "../../utils/travel-api"

const SignUp = () => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastname] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [passwordWarn, setPasswordWarn] = useState("")
    const {width, height} = useWindowDimensions()

    const signUpWithEmail = async () => {
        if(!firstName || !lastName || !email || ! password){
            Alert.alert("All fields are required")
            return
        }

        if (password.length < 8) {
            setPasswordWarn("password must be at least 8 characters")
            return
        }
        setPasswordWarn("")
        setLoading(true)
        const {data, error, } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data:{
                    first_name: firstName,
                    last_name: lastName
                }
            }
        })

        if (error) {
            Alert.alert("Error", error.message)
            setLoading(false)
            return
        }  
         setLoading(false)
        Alert.alert("success", "Account Created Successfully", [
            {
                text: "Ok",
                onPress: () => router.replace("/sign-in")
            }
        ])
       
    }

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
                <ScrollView>
                    <StatusBar style="dark" />
                      <BackButton />
                    <ReusableForms
                        value1={firstName}
                        value2={lastName}
                        value3={email}
                        passwordValue={password}
                        onchangeValue3Text={(text) => setEmail(text)}
                        onchangeValue1Text={(text) => setFirstName(text)}
                        onchangeValue2Text={(text) => setLastname(text)}
                        onChangePasswordText={(text) => setPassword(text)}
                        textStyle={{color: "red"}}
                        onchangeFullnameText={(text) => setFullname(text)}
                        buttonText={loading ? "Signing up..." : "Sign up"} 
                        disabled={loading}
                        buttonStyle={{marginTop: 0, opacity: loading ? 0.5 : 1 }}
                        buttonAction={() => signUpWithEmail()}
                        signingHeader="Sign up now" 
                        textContent={passwordWarn}
                        signingHeaderText="Please fill the details and create account" 
                        existingAccount="Already have an account?" 
                        existingAccountAction="Sign in" 
                        connect="connect"
                        navigate={() => router.navigate("/sign-in")}
                    />  
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>  
    )
}

export default SignUp

