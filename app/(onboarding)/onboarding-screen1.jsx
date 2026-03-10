import { router } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useWindowDimensions } from "react-native"
import OnboardScreen from "../../components/onboarding-screen"


export default function Index() {

    const {width, height} = useWindowDimensions()
    return (
        <>
            <StatusBar style="light" />
            <OnboardScreen headerText="Life is short and the world is" 
                backgroundImage={require("../../assets/images/onboard-1.png")}
                sideText="wide"
                vectorStyle={{left: width/1.98}}
                buttonText="Get Started"
                sideTextVector={require("../../assets/images/vector.png")}
                paragraph="At Friends tours and travel, skip we customize reliable and trustworthy educational tours to destinations all over the world"
                navigate={() => router.navigate("/onboarding-screen2")}
            />
        </>        
    )
}
