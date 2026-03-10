import { Text, View } from 'react-native'
import { SafeAreaView, } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import Destination from '../../components/destination-card'
import useAuthStore from '../../utils/auth-store'


const ViewAll = () => {
   const {destinations} = useAuthStore()

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
        <View style={{paddingBottom: 270}}>
            <BackButton prop="View all" propStyle={{color: "black"}} />
            <Text style={{fontFamily: "sfuidisplay", fontSize: 20, marginVertical: 20, textAlign: "center"}}>View all destinations</Text>
            <View>  
                <Destination data={destinations} mode="add" />   
            </View>
        </View>   
    </SafeAreaView>
  )
}
export default ViewAll


