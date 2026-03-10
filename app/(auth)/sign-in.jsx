import { router } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useEffect, useState } from "react"
import { Alert, Keyboard, TouchableWithoutFeedback, useWindowDimensions } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"
import ReusableForms from "../../components/reusable-input-fields"
import useAuthStore from "../../utils/auth-store"
import { supabase } from "../../utils/travel-api"

const SignIn = () => {
    const {width, height} = useWindowDimensions()
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const {fetchUser, user, fetchProfile} = useAuthStore()

    useEffect(() => {
        fetchUser()
    },[])
    
    useEffect(()=>{
        if(user?.id){
            fetchProfile(user.id)
        }
    },[user?.id])

    

    const signInWithEmail = async () => {
        try {
            if (!email || !password) {
                Alert.alert("All fields required")
                return
            }
    
            setLoading(true)
            const {data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            })

            if (error){
                Alert.alert("Sign in failed", error.message)
                return
            }
         
            if (data?.user) {
                router.replace("/home")
            }
        } catch (error) {
            Alert.alert("Error", error)
        } finally {
            setLoading(false)
        }
    }


    return (
       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
            <StatusBar style="dark" />
            <BackButton />
            <ReusableForms 
                value3={email}
                onchangeValue3Text={(text) => setEmail(text)}
                passwordValue={password}
                onChangePasswordText={(text) => setPassword(text)}
                signingContainerStyle={{marginBottom: 85}}
                textStyle={{color: "#FF7029", marginLeft: width/1.6}}
                textContent="Forgot password?"
                textAction={()=> router.navigate("/forgot-password")}
                signingHeaderStyle={{marginBottom: 8}}
                style1={{display: "none", }}
                buttonText={loading ? "Signing in...." : "sign in"}
                disabled={loading} 
                buttonStyle={{opacity: loading ? 0.5 : 1}}
                connect="connect"
                signingHeader="Sign in now" 
                signingHeaderText="Please sign in to continue to our app" 
                existingAccount="Don't have an account?" 
                existingAccountAction="Sign up"
                buttonAction={() => signInWithEmail()}
                navigate={()=> router.navigate("/sign-up")} 
                loginPage
               
            />     
            
        </SafeAreaView>
        </TouchableWithoutFeedback>
    )
}

export default SignIn

