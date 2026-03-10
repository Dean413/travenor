import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"

const Version = () => {
    return(
        <SafeAreaView style={{flex: 1, backgroundColor: "white",}}>
            <BackButton />
            <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                <Text style={{fontFamily: "sfuilight", fontSize: 50, color: "orange"}}>V. 1.0.0 </Text>
            </View>
        </SafeAreaView>
    )
    
}

export default Version