// app/index.jsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import useAuthStore from "../utils/auth-store";
import { supabase } from "../utils/travel-api";

export default function IndexRedirect() {
  const {user} = useAuthStore()
    useEffect(() => {
     const checkOnboarding = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const onboarded = await AsyncStorage.getItem("onboarded");
      if (!onboarded) {
        router.replace("/onboarding-screen1"); 
      }

      else if (session) {
        router.replace("/home")
      }
      else{
        router.replace("/sign-in")
      }
       
    };
    checkOnboarding();
  }, []);

  return null; 
}

// app/index.jsx

// export default function IndexRedirect() {
//    const {setUser, fetchProfile} = useAuthStore()
//   useEffect(() => {

      
//     const checkOnboarding = async () => {
//       const { data: { session } } = await supabase.auth.getSession()
    
//         const user = session?.user ?? null
//         setUser(user)
//       const onboarded = await AsyncStorage.getItem("onboarded");
//       if (!onboarded) {
//         router.replace("/onboarding-screen1"); 
//       }

//       else if (session) {
//         await fetchProfile(user.id)
//         router.replace("/home")
//       }
//       else{
//         router.replace("/sign-in")
//       }

      

     
       
//     };
//     checkOnboarding();
//   }, []);

//   return null; 
// }