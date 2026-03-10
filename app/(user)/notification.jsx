import { useState } from 'react'
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import NotificationCard from '../../components/notification-card'
import notifications from '../data/notifications'

const Notification = () => {
  const {width, height} = Dimensions.get("screen")
  const [active, setActive] = useState("Recent")
  const notificationsFilter = notifications.filter(item => item.type === active)
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
        <View>
          <BackButton prop="Notifications" propStyle={{color: "black"}} propContainer={{width: width * 0.62}} sideText="Clear all" />
          <View style={styles.container}>
            <Pressable onPress={()=> setActive("Recent")}><Text style={[styles.text, {color: active === "Recent" ? "#FF7029" : ""}]}>Recent</Text></Pressable>
            <Pressable onPress={()=> setActive("Earlier")}><Text style={[styles.text, {color: active === "Earlier" ? "#FF7029" : ""}]}>Earlier</Text></Pressable>
            <Pressable onPress={()=> setActive("Archived")}><Text style={[styles.text, {color: active === "Archived" ? "#FF7029" : ""}]}>Archived</Text></Pressable>
          </View>

          <FlatList
            data={notificationsFilter}
            keyExtractor={item => item.id}
            contentContainerStyle={{paddingBottom: 100, paddingTop: 20}}
            renderItem={({item})=>(
              <View style={{height: 80, flex: 1}}>
                <NotificationCard image={item.image} header={item.header} message={item.message} />
              </View>
            )}
          />
        </View>
    </SafeAreaView>
  )
}

export default Notification

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    marginTop: 30,
    borderBottomWidth: 0.2,
    paddingBottom: 8,
    borderBottomColor: "gray"
  },

  text: {
    fontFamily: "sfuidisplay",
    fontSize: 14
  }
})