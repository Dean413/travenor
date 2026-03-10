import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useFonts } from "expo-font"
import { Stack } from "expo-router"
import { useEffect } from "react"
import useAuthStore from "../utils/auth-store"
import { supabase } from "../utils/travel-api"

const queryClient = new QueryClient()
const RootLayout = () => {
    const { setUser, fetchProfile } = useAuthStore()
    const [loaded] = useFonts({
        geometr: require("../assets/fonts/ufonts.com_geometr415-blk-bt-black.ttf"),
        regularsans: require("../assets/fonts/gillsansmt.ttf"),
        sfuidisplay: require("../assets/fonts/sf-ui-display-semibold.otf"),
        sfuilight: require("../assets/fonts/sf-ui-display-light.otf"),
        sfuimedium: require("../assets/fonts/sf-ui-display-medium.otf")
    })

        useEffect(() => {
            const { data: listener } = supabase.auth.onAuthStateChange(
                async (event, session) => {
                    const user = session?.user ?? null

                    setUser(user)

                    if (event === "SIGNED_IN" && user) {
                        await fetchProfile(user.id)
                    }
                }
            )

            return () => {
                listener.subscription.unsubscribe()
            }
        }, [setUser])

        if (!loaded) return null

        return (
            <QueryClientProvider client={queryClient}>
                <Stack screenOptions={{ headerShown: false }} />
            </QueryClientProvider>
        )
}

export default RootLayout


// import { useFonts } from "expo-font"
// import { router, Stack } from "expo-router"
// import { useEffect } from "react"
// import useAuthStore from "../utils/auth-store"
// import { supabase } from "../utils/travel-api"

// const RootLayout = () => {
//     const { setUser, fetchProfile } = useAuthStore()
//     const [loaded] = useFonts({
//         geometr: require("../assets/fonts/ufonts.com_geometr415-blk-bt-black.ttf"),
//         regularsans: require("../assets/fonts/gillsansmt.ttf"),
//         sfuidisplay: require("../assets/fonts/sf-ui-display-semibold.otf"),
//         sfuilight: require("../assets/fonts/sf-ui-display-light.otf"),
//         sfuimedium: require("../assets/fonts/sf-ui-display-medium.otf")
//     })

//     useEffect(() => {
//         const { data: listener } = supabase.auth.onAuthStateChange(
//             async (event, session) => {
//                 const user = session?.user ?? null
//                 setUser(user)

//                 if (event === "SIGNED_IN") {
//                     await fetchProfile(user.id)
//                     router.replace("/home")
//                 }

//                 if (event === "SIGNED_OUT") {
//                     router.replace("/sign-in")
//                 }
//             }
//         )

//         return () => {
//             listener.subscription.unsubscribe()
//         }
//     }, [])

//     return (
//         <Stack screenOptions={{ headerShown: false }} />
//     )
// }

// export default RootLayout