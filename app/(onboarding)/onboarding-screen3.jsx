import AsyncStorage from "@react-native-async-storage/async-storage"
import { router } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useWindowDimensions } from "react-native"
import OnboardScreen from "../../components/onboarding-screen"


const OnboardingScreen3 = () => {
    const finishOnboarding = async () => {
        await AsyncStorage.setItem("onboarded", "true")
        console.log("set done")
        await AsyncStorage.getItem("onboarded")
        router.replace("/sign-up")
    }
    const {width, height} = useWindowDimensions()
    return (
        <>
            <StatusBar style="light"/>
            <OnboardScreen headerText="Life is short and the world is" 
                backgroundImage={require("../../assets/images/onboard-3.png")}
                sideText="people"
                buttonText="Next"
                sideTextVector={require("../../assets/images/vector3.png")}
                vectorStyle={{width: 88.72, height: 10.35, left: width/2.1, top: 74}}
                scrollThree={{width: 35, backgroundColor: "#24BAEC", borderRadius: 26}}
                scrollOne={{width: 13, backgroundColor: "#CAEAFF"}}
                scrollTwo={{width: 6, backgroundColor: "#CAEAFF"}}
                paragraph="To get the best of your adventure you just need to leave and go where you like. we are waiting for you"
                navigate={() => finishOnboarding()}
               
            /> 
        </>  
    )
}

export default OnboardingScreen3
