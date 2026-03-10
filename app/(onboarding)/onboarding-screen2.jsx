import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useWindowDimensions } from 'react-native'
import OnboardScreen from '../../components/onboarding-screen'

const Onboardingscreen2 = () => {
  const {width, height} = useWindowDimensions()
  return (
    <>
      <StatusBar style="light"/>
      <OnboardScreen headerText="It’s a big world out there go" 
        backgroundImage={require("../../assets/images/onboard-2.png")}
        sideText="explore"
        paragraph="To get the best of your adventure you just need to leave and go where you like. we are waiting for you"
        buttonText="Next"
        vectorStyle={{width: 102.5, height: 10.35, left: width/2.1, top: 74}}
        sideTextVector={require("../../assets/images/vector2.png")}
        scrollTwo={{width: 35, backgroundColor: "#24BAEC", borderRadius: 26}}
        scrollOne={{width: 13, backgroundColor: "#CAEAFF"}}
        navigate={() => router.navigate("/onboarding-screen3")}
       
      />
    </>   
  )
}
export default Onboardingscreen2