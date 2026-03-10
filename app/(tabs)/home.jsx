import { useQuery } from '@tanstack/react-query'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Destination from '../../components/destination-card'
import Icons from '../../components/top-icons'
import useAuthStore from '../../utils/auth-store'
import fetchDestination from '../data/destination-api'

const Home = () => {
   const {profile, user, fetchProfile, fetchUser, setDestinations} = useAuthStore()
   useEffect(() =>{
      if(user?.id){
         fetchProfile(user.id)
      } 
   }, [user?.id])
   

   const {data: destination} = useQuery({
      queryKey: ["destinations"],
      queryFn: fetchDestination,
   })

   useEffect(() => {
      setDestinations(destination)
   }, [destination])
  

  
   return (
      <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
         <StatusBar style="dark" />
         <View style={styles.profileAndIconContainer}>
            <View style={styles.profileContainer}>
               <Image source={profile?.profile_pic_url ? { uri: profile?.profile_pic_url } : require("../../assets/images/profile.png")} style={styles.profileImage} />
               <Text style={{fontFamily: "sfuimedium"}}>Hi, {profile?.first_name || "User"}</Text>
            </View>
            <Pressable onPress={()=> router.navigate("/notification")}> 
               <Text><Icons iconImage={require("../../assets/images/Notifications.png")} /></Text>
            </Pressable>
         </View>
         <View style={styles.exploreContainer}>
            <Text style={styles.exploreText}>Explore the</Text>
            <View style={{flexDirection: "row",}}>
               <Text style={{fontSize: 38, fontFamily: "sfuimedium"}}>Beautiful </Text>
               <View style={{position: "relative"}}>
                  <Text style={{color: "#FF7029", fontSize: 38, fontFamily: "sfuimedium"}}>World</Text>
                  <Image source={require("../../assets/images/world-vector.png")} style={styles.vectorIcon} />
               </View>
            </View>
         </View>
         <View>
            <View style={styles.bestDestinationContainer}>
               <Text style={{fontSize: 20, fontFamily: "sfuimedium"}}>Best Destination</Text>
               <Pressable onPress={() => router.navigate("/view-all")}><Text style={{fontSize: 14, fontFamily: "sfuilight", color: "#FF7029"}}>View all</Text></Pressable>
            </View>
            <Destination
               mode="add"
               data={destination}
               horizontal={true} 
               cardStyle={styles.card} 
               fontSize={{fontSize: 16}}
            />    
         </View> 
      </SafeAreaView> 
   )
}

export default Home

const styles = {
   profileAndIconContainer :{
      display: "flex", 
      flexDirection: "row", 
      width: 355, 
      height: 44,  
      marginHorizontal: "auto", 
      justifyContent: "space-between", 
      alignItems: "center", 
      marginTop: 30
   },

   profileContainer : {
      flexDirection: "row", 
      gap: 4, 
      paddingRight: 6, 
      backgroundColor: "#F7F7F9", 
      height: 44, 
      alignItems: "center", 
      borderRadius: 22   
   },

   profileImage :{
      width: 37, 
      height: 37,
      marginLeft: 5,
      borderRadius: 100
   },

   exploreContainer :{
      width: 300, 
      height: 102, 
      marginTop: 28, 
      marginLeft: 30
   },

   exploreText: {
      fontSize: 38, 
      fontFamily: "sfuilight", 
      lineHeight: 40
   },

   vectorIcon :{
      width: 98.92, 
      height: 10.34, 
      position: "absolute", 
      top: 41
   },

   bestDestinationContainer :{
      width: 355, 
      display: "flex", 
      flexDirection: "row", 
      justifyContent: "space-between", 
      marginHorizontal: "auto", 
      marginTop: 25,
      marginBottom: 20
   },

  card: {
      backgroundColor: "#fff",
      borderRadius: 20,
      paddingTop: 15,
      paddingBottom: 12,
      marginLeft: 20,
      width: 268,
      height: 384,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 8,
   },
};
