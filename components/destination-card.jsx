import { Feather } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { ActivityIndicator, Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import useBookmarks from "../app/data/bookmark";
import fetchDestination from "../app/data/destination-api";
import useAuthStore from "../utils/auth-store";
import { supabase } from "../utils/travel-api";
import Icons from "./top-icons";

const Destination = ({horizontal, cardStyle, destinationImageStyle, fontSize, data, mode}) => {
    const {user} = useAuthStore()
    const {bookmarks, setBookmarks} = useBookmarks()

     const {isLoading} = useQuery({
          queryKey: ["destinations"],
          queryFn: fetchDestination
       })

      const isBookmarked = (id) => {
        return bookmarks.some(b => b.destination_id === id);
      };
    
      const handleBookmark = async (item) => {
        if (mode == "add"){
          try {
            const {data: existingData} = await supabase.from('bookmarks').select("*").eq("user_id", user.id).eq("destination_id", item.id).single()
            if (existingData) {
              Alert.alert("Item already bookmarked")
              return
            }  
           
          } catch (e) {
            Alert.alert("Error", "Could not update bookmark.")
          }

          Alert.alert("Bookmark", "Add destination to bookmarks", [
            {
              text: "cancel",
              style: "cancel"
            },

            {
              text: "OK",
              onPress: async() => {
                try {
                  const {data, error} = await supabase.from("bookmarks").insert([
                  {
                    user_id: user.id,
                    destination_id: item.id,
                    rating: item.rating,
                    name: item.name,
                    location: item.location,
                    image: item.image,
                    about: item.about,
                    number_of_rating: item.number_of_rating,
                    price: item.price,
                  }]).select()
                  if (error) {
                    Alert.alert("error", error.message)
                  }
                  Alert.alert("Success", "Destination bookmarked")
                  setBookmarks(data || [])
                } catch (error) {
                  throw error
                  
                }
              }
            }
          ])
        }
        
        else {
          Alert.alert(
            "Remove",
            "Remove destination from bookmark?",
            [
              {
                text: "Cancel",
                style: "cancel"
              },
              {
                text: "OK",
                onPress: async () => {
                  try {
                    const { error } = await supabase.from("bookmarks").delete().eq("id", item.id);
                    if (error) throw error;

                    Alert.alert("Success", "Bookmark removed");

                  } catch (error) {
                    Alert.alert("Error", error.message);
                  }
                }
              }
            ]
          );
        }
      }
       
        

    return(
        <View>
        {
            isLoading ? (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center", marginTop: 15 }}>
              <ActivityIndicator size="large" color="#24BAEC" />
            </View>
            ) : (
            <FlatList
              data={data}
              horizontal={horizontal}
              contentContainerStyle={{marginTop: 30}}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
              <Pressable style={[styles.card,{...cardStyle}]} 
                onPress={() => 
                  router.navigate({pathname: "/details/[details]",
                  params: {id: item.id, name: item.name, image: item.image, location: item.location, rating: item.rating, price: item.price, numberOfRatings: item.number_of_rating, about: item.about}
                })}>
                <View style={{position: "relative"}}>
                  <Image source={{uri: item.image}} style={[styles.destinationImage, {...destinationImageStyle}]}/>
                
                  <Pressable  onPress={() => handleBookmark(item)}  style={styles.bookMarkContainer}>
                    <Text><Icons iconImage={require("../assets/images/bookmark.png")} style={{backgroundColor: isBookmarked(item.id) ? "#FF7029" :  "rgba(22, 24, 31, 0.4)",  }} iconImageStyle={{width: 12, height: 15}} /></Text>
                  </Pressable>
                </View>
                <View style={{ marginLeft: 24}}>
                  <View style={styles.destinationInfo}>
                    <Text style={{fontFamily: "sfuimedium", fontSize: 20, ...fontSize }}>{item.name}</Text>
                    <Text style={{fontSize: 15, fontFamily: "sfuilight", }}>⭐ {item.rating}</Text>
                  </View>
                  <View style={styles.destinationMapAndIcon}>
                    <Text style={{fontSize: 15, fontFamily: "sfuilight", color: "#7D848D"}}><Feather name="map-pin" size={15} /> {item.location}</Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Image  source={ require("../assets/images/humanIcon.png")} style={styles.humanIcon}/>
                        <Image  source={ require("../assets/images/humanIcon2.png")} style={styles.humanIcon}/>
                        <Image  source={ require("../assets/images/humanIcon3.png")} style={styles.humanIcon}/>
                        <Text style={styles.numberOfVisits}>{item.number_of_visits}</Text>
                      </View>
                  </View>
                </View>
              </Pressable>
            )}/>)
          }
    </View>
    )
    
}

export default Destination

const styles = StyleSheet.create({
   destinationImage :{
      width: "90%",
      height: "90%",
      alignSelf: "center",
      borderRadius: 16,
   },

   bookMarkContainer: {
      position: "absolute", 
      top: 20, 
      right: 30,
      width: 34, 
      height: 32 
   },

 

   destinationInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 24,
      marginTop: -20
   },

   destinationMapAndIcon:{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingRight: 24,
     
   },

   humanIcon: {
      width: 24,
      height: 24,
      borderRadius: 12,
      marginLeft: -8,
   },

   numberOfVisits: {
      marginLeft: -6,
      backgroundColor: "#F8F9FA",
      borderRadius: 20,
      fontFamily: "sfuilight",
      paddingHorizontal: 2,
      paddingVertical: 4,
      width: 22.9,
      height: 24,
      fontSize: 11,
      textAlign: "center",
   },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: "auto",
    paddingTop: 15,
    width: "90%",
    height: 500,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 40
  },
});