import { router } from 'expo-router'
import { useState } from 'react'
import { Alert, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import ReusableForms from '../../components/reusable-input-fields'
import { supabase } from '../../utils/travel-api'

const NewPassWord = () => {
    const [newPassWord, setNewPassword] = useState("")
    const [confirmPassword, setConfirmpassword] = useState("")
    const [loading, setLoading] = useState(false)

//    const resetPassword = async () => {

//         if (newPassWord !== confirmPassword){
//             Alert.alert("Passwords do not match");
//             return;
//         }

//         try {
//             setLoading(true);

//             const {data, error } = await supabase.auth.updateUser({
//                 password: newPassWord
                
//             });
//             console.log("SESSION:", data.session);

//             if (error) throw error;

//             Alert.alert(
//                 "Success",
//                 "Password changed successfully",
//                 [
//                     {
//                         text: "OK",
//                         onPress: () => router.replace("/sign-in")
//                     }
//                 ]
//             );

//         } catch (error) {
//             Alert.alert("Error", error.message);
//         } finally {
//             setLoading(false);
//         }
//     };  

// const resetPassword = async () => {

//     if (newPassWord !== confirmPassword){
//         Alert.alert("Passwords do not match");
//         return;
//     }

//     try {
//         setLoading(true);

//         const { data: sessionData } = await supabase.auth.getSession();
//         console.log(sessionData.session)

//         if (!sessionData.session) {
//             Alert.alert("Session expired. Please verify OTP again.");
//             return;
//         }

//         const { error } = await supabase.auth.updateUser({
//             password: newPassWord
//         });

//         if (error) throw error;

//         Alert.alert(
//             "Success",
//             "Password changed successfully",
//             [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/sign-in")
//                 }
//             ]
//         );

//     } catch (error) {
//         Alert.alert("Error", error.message);
//     } finally {
//         setLoading(false);
//     }
// };

    const resetPassword = async () => {
        if (!newPassWord) {
            Alert.alert("all fields required")
            return
        }

    if (newPassWord !== confirmPassword){
        Alert.alert("Passwords do not match");
        return;
    }

    try {
        setLoading(true);

        const { error } = await supabase.auth.updateUser({
            password: newPassWord.trim()
        });

        if (error){
            Alert.alert("error", error.message)
        }
        else {
            Alert.alert("Success", "Password changed successfully");

        setTimeout(() => {
            router.replace("/sign-in");
        }, 800);
        }

        

    } catch (error) {
        Alert.alert("Error", error.message);
    } finally {
        setLoading(false);
    }
};
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
        <View>
            <BackButton />
            <ReusableForms 
                placeholder1="New Password"
                placeholder2="Confirm Password"
                passwordValue={newPassWord}
                onChangePasswordText={(text) => setNewPassword(text)}
                confirmPasswordValue={confirmPassword}
                onchangeConfirmPasswordValue={(text) => setConfirmpassword(text)}   
                style2={{display: "none",}}
                style1={{display: "none"}}
                disabled={loading}
                buttonText={loading ? "Resetting..." : "Reset Password"}
                buttonStyle={{marginTop: 0, opacity: loading ? 0.5 : 1 }}
                signingHeader="Reset Password" 
                buttonAction={resetPassword}
                signingHeaderText="Enter New Password" 
            />  
        </View>

    </SafeAreaView>
  )
}

export default NewPassWord