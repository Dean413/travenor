import { Entypo, Feather } from '@expo/vector-icons'
import { router } from 'expo-router'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'
import Input from '../../components/input'
import MessagesComponent from '../../components/message-component'
import messages from '../data/messages'

const Messages = () => {
  return (
   <SafeAreaView style={{backgroundColor: "white", flex: 1}} edges={{top: "maximum"}}>
    <View style={{position: "relative"}}>
      <BackButton prop="Messages" propStyle={{color: "black"}} />
      <Entypo name="dots-three-vertical" size={22} color="black" style={styles.threeDots} />
    </View>

   

    <View style={styles.messages}>
      <Text style={{fontFamily: "sfuidisplay", lineHeight: 28, fontSize: 20}}>Messages</Text>
      <Feather name="edit" size={24} color="black" />
    </View>

    <Input placeholder='search for chats & messages' icon={<Feather name="search" size={24} color="#7D848D" />} />

    

  
   <FlatList data={messages}
      keyExtractor={item => item.id}
      renderItem={({item})=> (
        <Pressable onPress={() => router.navigate({pathname: "../[chat]",
          params: {name: item.name, message: item.message, time: item.time, activeStatus: item.activeStatus}
        })}>
          <MessagesComponent image={item.image} name={item.name} message={item.message} status={item.status} time={item.time} />

        </Pressable>
      )}
   />
   
   
   </SafeAreaView>
  )
}

export default Messages

const styles = StyleSheet.create({
  messages : {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginHorizontal: "auto",
    marginVertical: 20,
    
  },

  threeDots: {
    position: 'absolute', 
    backgroundColor: "#F7F7F9", 
    borderRadius: 30, 
    padding: 10, 
    right: 20, 
    top: 20, 
    width: 44, 
    height: 44
  },

  input :{
    backgroundColor: "#F7F7F9",
    width: "90%",
    marginHorizontal: "auto",
    height: 48,
    borderRadius: 16,
    paddingLeft: 50,
    fontFamily: "sfuilight"
  },

  searchIcon: {
    position: "absolute",
    top: 12,
    left: 30
    
  },

  inputContainer: {
    position: "relative",
    marginBottom: 20
  }
})