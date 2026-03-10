import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";
import BackButton from "../../../components/back-button";
import Button from "../../../components/button";
import Loading from "../../../components/loading";
import Icons from "../../../components/top-icons";
import useAuthStore from "../../../utils/auth-store";
import { supabase } from "../../../utils/travel-api";

export default function DestinationDetails() {
  const local = useLocalSearchParams();
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const {width, height} = Dimensions.get("screen")
  const [numberOfLines, setNumberOfLines] = useState(false)
  const [loading, setLoading] = useState(false)
  const {user} = useAuthStore()
  
  
  
  const insertSchedule = async (id) => {
    try {
      if (!selectedDate) return;
    setShowCalendar(false); 
    const {data: existingSchedule} = await supabase.from("schedules").select("*").eq("schedule_id", id).single()
    if(existingSchedule){
      Alert.alert("Schedule already exists")
      return
    }
    setLoading(true)
    const {error} = await supabase.from("schedules").insert(
      {
        user_id: user.id,
        name: local.name,
        schedule_id: local.id,
        location: local.location,
        image: local.image,
        about: local.about,
        number_of_rating: local.numberOfRatings,
        rating: local.rating,
        date: selectedDate,
        price: local.price,
        image: local.image
      }
    ) 
    if(error) {
      Alert.alert("an error occured", error.message)
      return
    }
    else {
      Alert.alert("Booking successful")
    }
    } catch (error) {
      throw error
      
    } finally{
      setLoading(false)
    }
  }

  return (
    
    <ScrollView style={{backgroundColor: "white"}}>
     
      <View style={{backgroundColor: "green", position: "relative", }}>
        <Image source={{uri: local.image}} style={{width:width, height: 475, position: "absolute" }}/>
        <BackButton prop="Details" backButtonStyle="rgba(22, 24, 31, 0.2)" backButtonContainer={{marginTop: 30}} backbuttonColor="white" />
        <Icons iconImage={require("../../../assets/images/bookmark.png")} style={styles.bookMark} iconImageStyle={{width: 20, height: 20}}/>
      </View>

      <View style={[styles.detailsContainer, {width: width, marginTop: height * 0.41,}]}>
        <View style={{marginTop: 40, marginLeft: 15}}>
          <Text style={{fontSize: 20, fontFamily: "sfuidisplay", marginLeft: width* 0.045}}>{local.name}</Text>
          <Text style={{fontSize: 15, fontFamily: "sfuilight", marginLeft: width* 0.045, color: "#7D848D"}}>{local.location}</Text>
          <View style={[ styles.pricingAndLocation,{width: width*0.87,}]}>
            <Text style={{fontSize: 15, fontFamily: "sfuilight", color: "#7D848D"}}>
              <Feather name="map-pin" size={15} /> 
              {local.location}
            </Text>
            <Text style={{fontFamily: "sfuimedium", fontSize: 13}}>{local.rating} 
              <Text style={{fontFamily: "sfuilight", color: "#7D848D"}}>({local.numberOfRatings})</Text>
            </Text>
            <Text style={{fontFamily: "sfuilight", fontSize: 13, color: "#24BAEC"}}>${local.price}<Text style={{color: "#7D848D"}}>/Person</Text></Text>
          </View>

          <View style={[styles.thumbnailContainer, {width: width * 0.87,}]}>
            <Image source={require("../../../assets/images/destination1.png")} style={styles.thumbnail} />
            <Image source={require("../../../assets/images/destination2.png")} style={styles.thumbnail} />
             <Image source={require("../../../assets/images/destination1.png")} style={styles.thumbnail} />
            <Image source={require("../../../assets/images/destination1.png")} style={styles.thumbnail} />
            <Image source={require("../../../assets/images/destination1.png")} style={styles.thumbnail} />
          </View>

          <View style={{marginTop: 20, }}>
            <Text style={{fontFamily: "sfuidisplay", fontSize: 20, marginLeft: width* 0.045}}>About Destination</Text>
            <Text numberOfLines={numberOfLines ? undefined : 4} style={[styles.About, {width: width * 0.87, }]}>{local.about}</Text>
            <Pressable style={{marginTop: 6, marginLeft: width * 0.045,  fontFamily: "sfuimedium",}} onPress={() => setNumberOfLines(!numberOfLines)}>
              <Text style={{color: "orange"}}>{numberOfLines ? "Read less" : "Read more"}</Text>
            </Pressable>
          </View>
          <Button disabled={loading} navigate={() => setShowCalendar(true)} style={{marginTop: 20, marginBottom: 20, backgroundColor: loading ? "rgba(36, 186, 236,0.4)": "#24baec"}} buttonText="Book now" />
        </View>
      </View>
      <Modal visible={showCalendar} transparent={true} animationType="slide">
        <View style={{flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end",}}>
          <View style={{backgroundColor: "white", borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20, height: "60%",}}>
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
              Select Travel Date
            </Text>
            <Calendar minDate={new Date().toISOString().split("T")[0]} onDayPress={(day) => { setSelectedDate(day.dateString);}}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: "#24BAEC",
                },
            }}/>
            <Pressable 
              onPress={()=>insertSchedule(local.id)}
              style={{backgroundColor: "#24BAEC", padding: 15, borderRadius: 12, marginTop: 20, alignItems: "center",}}>
              <Text style={{ color: "white", fontWeight: "600" }}>
                Confirm Date
              </Text>
            </Pressable>
            <Pressable onPress={() => setShowCalendar(false)} style={{ alignItems: "center", marginTop: 10 }}>
              <Text style={{ color: "gray" }}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal> 
       {loading && (
          <Loading />
        )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 20,
  },
  title: {
    fontSize: 22,
    fontFamily: "sfuimedium",
    marginTop: 16,
  },

  thumbnail: {
    height: 42, 
    width: 42, 
    borderRadius: 10,
  },

  thumbnailContainer: {
    height: 42, 
    marginHorizontal: "auto", 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginTop: 12
  },

  About: {
    marginHorizontal: "auto", 
    fontFamily: "sfuilight", 
    lineHeight: 22, 
    color: "#7D848D"
  },

  bookMark: {
    position: "absolute", 
    top: 50, 
    right: 14,  
    backgroundColor: "rgba(22, 24, 31, 0.2)"
  },

  detailsContainer: {
    borderTopRightRadius: 50, 
    borderTopLeftRadius: 50,
    backgroundColor: "white"
  },

  pricingAndLocation: {
    flexDirection: "row",  
    justifyContent: "space-between", 
    marginLeft: 20,
    marginTop: 12
  },

 
});

