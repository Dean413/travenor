import { FontAwesome } from '@expo/vector-icons'
import { router } from 'expo-router'
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import Icons from '../../components/top-icons'
import useAuthStore from '../../utils/auth-store'

const Profile = () => {
  const {profile, user, logout} = useAuthStore()
  const handleLogout = () => {
    Alert.alert(
      "Sign out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes",
          style: "destructive",
          onPress: async () => {
            await logout()
            router.replace("/sign-in")
          },
        },
      ]
    )
  }

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
      <ScrollView>
      <View style={{position: "relative"}}>
        <BackButton prop="Profile" propStyle={{color: "black", fontFamily: "sfuidisplay"}} />
        <Pressable style={{position: "absolute", right: 24, top: 24}} onPress={()=> router.navigate("/edit-profile")}>
          <Icons iconImage={require("../../assets/images/edit.png")} />
        </Pressable>
        
      </View>
     
      <View style={styles.ProfileImageContainer}>
        <Image source={profile?.profile_pic_url ? { uri: profile?.profile_pic_url } : require("../../assets/images/profile.png")} style={styles.image}/>
        <Text style={styles.cardText1}>{profile?.first_name}</Text>
        <Text style={{fontFamily: "sfuimedium", fontSize: 16, color: "#7D848D"}}>{user?.user_metadata?.email}</Text>
      </View>

      <View style={styles.firstCardContainer}>
       
        <View >
          <Text style={styles.cardText1}>Reward Points</Text>
          <Text style={styles.cardText}>360</Text>
        </View>
       
        <View>
          <Text style={styles.cardText1}>Travel Trips</Text>
          <Text style={styles.cardText}>260</Text>
        </View>

        <View>
          <Text style={styles.cardText1}>Bucket Lists</Text>
          <Text style={styles.cardText}>135</Text>
        </View>
      </View>

      <View style={styles.list}>
        <View style={styles.listChildren}>
          <Image source={require("../../assets/images/profile-icon.png")} style={styles.icon} />
          <Text style={styles.text2}>Profile</Text>
          <FontAwesome name="angle-right" size={20} color="#7D848D" style={styles.angle}  />
        </View>

        <View style={styles.listChildren}>
          <Image source={require("../../assets/images/bookmark2.png")} style={styles.icon} />
          <Pressable onPress={()=> router.navigate("/bookmarks")}><Text style={styles.text2}>Bookmarks</Text></Pressable>
          <FontAwesome name="angle-right" size={20} color="#7D848D" style={styles.angle}  />
        </View>

        <View style={styles.listChildren}>
          <Image source={require("../../assets/images/previous_trip.png")} style={styles.icon} />
          <Text style={styles.text2}>Previous Trips</Text>
          <FontAwesome name="angle-right" size={20} color="#7D848D" style={styles.angle}  />
        </View>

        <View style={styles.listChildren}>
          <Image source={require("../../assets/images/settings.png")} style={styles.icon} />
          <Text style={styles.text2}>Settings</Text>
          <FontAwesome name="angle-right" size={20} color="#7D848D" style={styles.angle}  />
        </View>

        <Pressable onPress={()=> router.push("/version")} style={styles.listChildren}>
          <Image source={require("../../assets/images/version.png")} style={styles.icon} />
          <Text style={styles.text2}>Version</Text>
          <FontAwesome name="angle-right" size={20} color="#7D848D" style={styles.angle} />
        </Pressable>
      </View>
     
      <Pressable onPress={handleLogout}>
        <Text style={styles.signOut}> Sign out</Text>
      </Pressable>
      </ScrollView>
     
    </SafeAreaView>
    
  )
}

export default Profile

const styles = StyleSheet.create({
  ProfileImageContainer: {
    marginVertical: 20,
    alignItems: "center"
  },

  image: {
    width: 96,
    height: 96,
    borderRadius: 100
  },

  text: {
    fontFamily: "sfuimedium",
    fontSize: 18,
    marginLeft: 20,
    marginBottom: 12
  },

  firstCardContainer : {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: 10,
    height: "100%",
    marginHorizontal: "auto",
    width: "85%",
    height: 78,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
  },

  cardText1: {
    fontFamily: "sfuidisplay", 
    textAlign: "center", 
    fontSize: 14,
    paddingVertical: 4
  },

  cardText:{
     textAlign:"center",
     color: "#FF7029",
     fontFamily: "sfuidisplay",
     fontSize: 16
  },

  list: {
    marginTop: 30,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingTop: 10,
    marginHorizontal: "auto",
    width: "85%",
    height: "350",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
    position: "relative"
  },

  listChildren: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 20,
    paddingVertical: 12,
    borderBottomWidth: 0.2,
    borderBottomColor: "#7D848D",
   
  },

  icon: {
    width: 24,
    height: 24,
    marginLeft: 12
  },

  text2: {
    fontFamily: "sfuidisplay",
    fontSize: 16
  },

  angle: {
    position: "absolute",
    right: 12,
    top: 12
  },

  signOut: {
    color: "white",
    fontFamily: "sfuilight",
    textAlign: "center",
    fontSize: 18,
    backgroundColor: "#FF7029",
    width: "30%",
    marginHorizontal: "auto",
    height: 40,
    padding: 4,
    marginTop: 20,
    borderRadius: 8
  }
})