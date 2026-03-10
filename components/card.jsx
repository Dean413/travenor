import { Text, View } from "react-native";

const Cards = ({cardStyle}) => {
    return (
        <View>
            <Pressable style={[styles.card, {...cardStyle}]}  
                onPress={() =>  router.navigate({pathname: "/details/[details]",
                params: {id: item.id, name: item.name, image: item.image, location: item.location, rating: item.rating, price: item.price, numberOfRatings: item.number_of_rating, about: item.about}
                })}>
                <View style={{position: "relative"}}>
                    <Image source={{uri: item.image}} style={styles.destinationImage}/> 
                    <Pressable style={styles.bookMarkContainer}>
                        <Text><Icons iconImage={require("../../assets/images/bookmark.png")} style={styles.bookMark} iconImageStyle={{width: 12, height: 15}} /></Text>
                    </Pressable>
                </View>
                <View style={{ marginLeft: 24, marginTop: 12 }}>
                    <View style={styles.destinationInfo}>
                        <Text style={{fontFamily: "sfuimedium", fontSize: 18, }}>{item.name}</Text>
                        <Text style={{fontSize: 15, fontFamily: "sfuilight", }}>⭐ {item.rating}</Text>
                    </View>
                    <View style={styles.destinationMapAndIcon}>
                        <Text style={{fontSize: 15, fontFamily: "sfuilight", color: "#7D848D"}}><Feather name="map-pin" size={15} /> {item.location}</Text>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Image  source={ require("../../assets/images/humanIcon.png")} style={styles.humanIcon}/>
                            <Image  source={ require("../../assets/images/humanIcon2.png")} style={styles.humanIcon}/>
                            <Image  source={ require("../../assets/images/humanIcon3.png")} style={styles.humanIcon}/>
                            <Text style={styles.numberOfVisits}>{item.number_of_visits}</Text>
                        </View>
                    </View>
                </View>
            </Pressable>
        </View>
    )
}

export default Cards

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
      width: 118, 
      backgroundColor: "#F7F7F9", 
      height: 44, 
      alignItems: "center", 
      borderRadius: 22   
   },

   profileImage :{
      width: 37, 
      height: 37,
      marginLeft: 5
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

   destinationImage :{
      width: 240,
      height: 286,
      alignSelf: "center",
      borderRadius: 16,
   },

   bookMarkContainer: {
      position: "absolute", 
      top: 20, 
      left: 210, 
      width: 34, 
      height: 32 
   },

   bookMark :{
      backgroundColor: "rgba(22, 24, 31, 0.4)",  
   },

   destinationInfo: {
      flexDirection: "row",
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
    paddingTop: 15,
    height: "100%",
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
