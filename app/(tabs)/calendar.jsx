import { Feather, FontAwesome, Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../../components/back-button';
import useAuthStore from '../../utils/auth-store';
import { supabase } from '../../utils/travel-api';

const Schedule = () => {
  const {user} = useAuthStore()
  // const [schedules, setSchedules] = useState([])
  const [selectedDate, setSelectedDate] = useState(null);
  // const [loading, setLoading] = useState(false)

  
    
      const userId = user.id
      
      const {data: schedules=[], isLoading, isFetching, refetch} = useQuery({
        queryKey: ["schedules", userId],
        queryFn: async () => {
          const {data, error} = await supabase.from("schedules").select("*").eq("user_id", userId )
          if (error){
            throw error
            
          }
          return data
        }
      })

     useFocusEffect(
  React.useCallback(() => {
    refetch();
  }, [])
);
      



  const deleteSchedules = (id) => {
    Alert.alert("Delete", "Are you sure you want to delete this schedule?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "OK",
        style: "destructive",
        onPress: async () => {
          try {
            const { error } = await supabase.from("schedules").delete().eq("id", id).eq("user_id", user.id);
            console.log(id)

            if (error) {
              Alert.alert("Failed to delete", error.message);
              return;
            }

            Alert.alert("Deleted", "Schedule deleted successfully");
            refetch()
          } catch (err) {
            Alert.alert("Error", err.message);
          }
        },
      },
    ]);
  };



  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}} edges={{top: "maximum"}}>
      <View style={{position: "relative"}}>
        <BackButton prop="Shedule" propStyle={{color: "black"}} />
        <Ionicons onPress={() => router.push("/schedule")} style={{position: "absolute", right: 30, top: 25, backgroundColor: "#f9f8f7", padding: 8, borderRadius: 25}} name="add" size={24} color="black" />
      </View>

      <View style={{width: "100%", marginHorizontal: "auto",}}>
        <Calendar onDayPress={day => {setSelectedDate(day.dateString);}} markedDates={{
          [selectedDate]: {selected: true, disableTouchEvent: true, },  
        }} style={styles.calendar} theme={{
          selectedDayBackgroundColor: "orange",
          textDayFontFamily: "sfuidisplay",
          textDayHeaderFontFamily: "sfuidisplay", 
          textMonthFontFamily: "sfuidisplay"
        }}  />
      </View>

      <View style={styles.bestDestinationContainer}>
        <Text style={{fontSize: 20, fontFamily: "sfuidisplay"}}>My Schedule</Text>
        <Text style={{fontSize: 14, fontFamily: "sfuilight", color: "#24BAEC"}}>View all</Text>
      </View>

      <ScrollView>
        {isLoading || isFetching ? 
          (
            <ActivityIndicator size="large" />
          
          ):
          schedules.length === 0 ? (
            <View style={{alignItems:"center", marginTop:40}}>
              <Text style={{ color:"red",fontSize:20,fontFamily:"sfuidisplay"}}>No Schedule Found!</Text>
            </View>
          ) 
          : 
          (
            schedules.map((index) => (
              <Pressable key={index.id}  style={styles.card}>
                <View style={{position: "relative"}}>
                  <Image source={{uri: index.image}} style={styles.destinationImage}/>
                </View>
                <View>
                  <View style={styles.destinationInfo}>
                    <Text style={{fontFamily: "sfuidisplay", fontSize: 12, color: "#7D848D", marginBottom: 8}}><FontAwesome name="calendar" size={15} color="gray" />  {index.date}</Text>
                    <Text style={{fontFamily: "sfuimedium", fontSize: 15, }}>{index.name}</Text>
                  </View>
                  <View style={styles.destinationMapAndIcon}>
                    <Text style={{fontSize: 12, fontFamily: "sfuidisplay", color: "#7D848D"}}><Feather name="map-pin" size={15} /> {index.location}</Text>
                    <Pressable onPress={() => deleteSchedules(index.id)} style={{position: "absolute", left: 200}}><Text style={{color: "red", fontFamily: "sfuimedium"}}>Delete</Text></Pressable>
                  </View>
                </View>
              </Pressable>
            )) 
          )
        } 
      </ScrollView>
       
    </SafeAreaView>
  )
}

export default Schedule

const styles = StyleSheet.create({
  calendar: {
    marginTop: 30,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingTop: 15,
    marginLeft: 20,
    width: "90%",
    height: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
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
    position: "relative",
    flexDirection: "row",
    paddingTop: 15,
    marginBottom: 20,
    marginLeft: 20,
    width: "90%",
    height: 100,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
    gap: 12
  },

   destinationInfo: {
      flexDirection: "column",
      justifyContent: "space-between",
      paddingRight: 24,
      
   },

   destinationMapAndIcon:{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingRight: 24,
      marginTop: 6,
     
   },

   destinationImage :{
      width: 80,
      height: 80,
      borderRadius: 16,
      marginLeft: 8
   },

})