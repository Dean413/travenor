import { Feather, SimpleLineIcons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import Input from '../../components/input'
import useAuthStore from '../../utils/auth-store'

const Search = () => {
  const {destinations, destinationLoading} = useAuthStore()
  const [search, setSearch] = useState("")

  const filteredDestination = destinations?.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))

  console.log(destinations)
  const {width, height} = useWindowDimensions()
  
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
      <View>
        <BackButton action={()=>router.back()} prop="Search" propStyle={{color: "black"}} sideText="cancel" propContainer={{width: width * 0.65}} />
        <View style={{position: "relative", marginVertical: 10}}>
          <Input placeholder="Search Places" inputStyle={{fontFamily: "sfuilight", color: "black", fontSize: 16}} icon={<Feather name="search" size={24} color="#7D848D"  />} onChange={(text) => setSearch(text)} />
          <SimpleLineIcons name="microphone" size={24} color="blue" style={{position: "absolute", right: 30, top: 12, color: "gray"}} />
        </View>
      

        <View>
          
          <View>
            <Text style={{fontSize: 20, fontFamily: "sfuidisplay", marginLeft: 27}}>Search Places</Text>
            {destinationLoading ? (
              <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#24BAEC" />
              </View>
              ) :
              (
              <FlatList style={{height: "100%", width: "95%", marginHorizontal: "auto"}}
                data={filteredDestination}
                numColumns={2}
                contentContainerStyle={{marginTop: 12, paddingBottom: 140}}
                columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                
                <Pressable style={styles.card} 
                  onPress={() => 
                    router.navigate({pathname: "/details/[details]",
                    params: {id: item.id, name: item.name, image: item.image, location: item.location, rating: item.rating, price: item.price, numberOfRatings: item.number_of_rating, about: item.about}
                  })}>
                  <View style={{position: "relative"}}>
                    <Image source={{uri: item.image}} style={styles.destinationImage}/>
                  </View>
                  <View style={{ marginLeft: 20, marginTop: 12 }}>
                    <View style={styles.destinationInfo}>
                      <Text style={{fontFamily: "sfuimedium", fontSize: 14, }}>{item.name}</Text>
                    </View>
                    <View style={styles.destinationMapAndIcon}>
                      <Text style={{fontSize: 12, fontFamily: "sfuilight", color: "#7D848D"}}><Feather name="map-pin" size={12} /> {item.location}</Text>
                    </View>
                     <Text style={{fontFamily: "sfuilight", fontSize: 12, color: "#24BAEC"}}>${item.price}<Text style={{color: "#7D848D", fontSize: 12}}>/Person</Text></Text>
                  </View>
                </Pressable>
              )}/>)
            }
          </View>
        </View> 
      </View>
    </SafeAreaView>
   
  )
}

export default Search

const styles = StyleSheet.create({
  destinationImage :{
    width: 137,
    height: 124,
    alignSelf: "center",
    borderRadius: 16,
  
  },

  destinationMapAndIcon:{
      flexDirection: "row",
     
   },

   card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 30,
    paddingTop: 15,
    // height: "100%",
    // marginLeft: 20,
    width: 161,
    height: 220,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
  },

})