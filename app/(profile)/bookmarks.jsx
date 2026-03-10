import { ActivityIndicator, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"
import Destination from "../../components/destination-card"
import useBookmarks from "../data/bookmark"

const Bookmarks = () => {
    const {loading, bookmarks} = useBookmarks()
    return (
        <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
            <View style={{paddingBottom: 270}}>
                <BackButton prop="View all" propStyle={{color: "black"}} />
                <Text style={{fontFamily: "sfuidisplay", fontSize: 20, marginVertical: 20, textAlign: "center"}}>View your bookmarks</Text>
                {
                    loading ? 
                    (
                        <ActivityIndicator size="large" />
                    ) :

                    bookmarks.length === 0 ? 
                    (
                        <View style={{ alignContent: "center", justifyContent: 'center'}}>
                            <Text style={{color: "red", fontSize: 30, textAlign: "center", fontFamily: "sfuidisplay",}}>No Bookmarks Found!</Text>
                        </View>
                    )
                    :

                    (
                    <View>  
                    <Destination data={bookmarks}  />   
                    </View>
                    )
                }
               
            </View>   
        </SafeAreaView>
    )
}

export default Bookmarks