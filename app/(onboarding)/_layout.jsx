import { Stack } from "expo-router"

const OnboardLayout = () => {
    return(
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="onboarding-screen1" />
             <Stack.Screen name="onboarding-screen2" />
              <Stack.Screen name="onboarding-screen3" />
        </Stack>
    )
}

export default OnboardLayout