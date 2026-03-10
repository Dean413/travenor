import { Alert } from "react-native"
import { supabase } from "../../utils/travel-api"

    const fetchDestination = async () => {
        try {    
            const {data, error} = await supabase.from("travel_api").select("*")
            if (error) {
                Alert.alert("Error fetching", error.message)
                return
            }

            return data
        } catch (error) {
            Alert.alert("error", error)   
        } 
    }


export default fetchDestination