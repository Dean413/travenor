import { Fontisto, MaterialCommunityIcons, SimpleLineIcons } from "@expo/vector-icons"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { Dimensions, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import BackButton from "../../components/back-button"
import Icons from "../../components/top-icons"

const Chat =()=>{
    const [send, setSend] = useState(false)
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const local = useLocalSearchParams()

    useEffect(() => {
        const saveMessages = async () => {
            try {
                await AsyncStorage.setItem("chatMessages", JSON.stringify(messages));
            } catch (e) {
                console.log("Failed to save messages", e);
            }
        };

        saveMessages();
    }, [messages]);

    useEffect(() => {
        const loadMessages = async () => {
            try {
                const storedMessages = await AsyncStorage.getItem("chatMessages");
                if (storedMessages !== null) {
                    setMessages(JSON.parse(storedMessages));
                }
            } catch (e) {
               console.log("Failed to load messages", e);
            }
        };
        loadMessages();
    }, []);

    const handleSend = () => {
        if (message.trim() === "") return
        const now = new Date();
        const time = now.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        setMessages(prev => [
            ...prev,
            { id: Date.now().toString(), text: message, time: time }
        ]);
        setMessage("")   
    };

    const {width, height} = Dimensions.get("screen")
  
    return(
        <SafeAreaView style={{flex: 1, backgroundColor: "white"}}>
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
                <View>
                    <BackButton prop={local.name} propStyle={{color: "black"}} />
                    <Text style={[styles.active, {color: local.activeStatus == "Active now" ? "#19B000" : "#7D848D"}]}>{local.activeStatus}</Text>
                    <Icons iconImage={require("../../assets/images/phone.png")} style={{position: "absolute", top: 22, right: 20}} />
                </View>
                <ScrollView style={{flex: 1}}>
                    <View style={{width: "100%", backgroundColor: "#e9edf3", height: 1, marginTop: 15}}></View>
                        <View style={styles.todayContainer}>
                        <Text style={styles.today}>Today</Text>
                    </View>
                    
                    <View style={styles.chatContainer}>
                        <Text style={styles.chat}>{local.message}</Text> 
                        <Text style={styles.time}>{local.time}</Text> 
                    </View>

                    <View style={{marginBottom: 50}}>
                        {
                            messages.map((index)=>(
                                <View style={styles.replyContainer} key={index.id}>
                                    <Text style={styles.reply}>
                                        {index.text}
                                    </Text>
                                    <Text style={styles.replyTime}>{index.time}</Text>
                                </View>
                            ))
                        }
                    </View>
                </ScrollView>
                <View style={styles.inputContainer}>     
                    <View style={{position:"relative", width: "80%", }}>
                        <TextInput value={message} onChangeText={setMessage} placeholder='Type your message' style={styles.input} placeholderTextColor="#7D848D"  multiline={true}/>
                        <Fontisto name="paperclip" size={18} color="#7D848D" style={{position: "absolute", top: 13, right: 50, transform: [{rotate: "180deg"}]}}/>
                    </View>

                    <View style={{backgroundColor: "#24BAEC", height: 48, width: 48, borderRadius: 25, justifyContent: "center"}}> 
                        {message.length > 0
                            ?  <Pressable onPress={handleSend}><MaterialCommunityIcons name="send-variant-outline" size={24} color="white" style={{alignSelf: "center"}} /></Pressable>
                            : <SimpleLineIcons name="microphone" size={24} color="white" style={{alignSelf: "center"}} />
                        }
                    </View>
                </View>
            </KeyboardAvoidingView>   
        </SafeAreaView>    
    )
}

export default Chat

const styles = StyleSheet.create({
    
    active :{
        textAlign: "center",
        fontFamily: "sfuilight",
        fontSize: 14
    },

    chatContainer :{
        flexDirection: "row", 
        width: "80%",
        marginLeft: "15%",
        marginTop: "4%", 
        justifyContent: "flex-end",
        position: "relative",
        borderTopRightRadius: 10,
        borderTopRightRadius: 10,
        borderBottomLeftRadius: 30,
        
    },

    time :{
        color: "#7D848D", 
        fontSize: 12,
        fontFamily: "sfuilight",
        position: "absolute",
        bottom: 0
    },

    chat : {
        backgroundColor: '#E5F4FF',
        padding: 15,
        fontFamily: "sfuilight",
        borderTopRightRadius: 10,
        borderTopRightRadius: 10,
        borderBottomLeftRadius: 30,
    },


      replyContainer :{
       
        width: "80%",
        marginTop: "5%",
        marginLeft: "5%",
        borderRadius: 12,
        flexDirection: "row",
        marginBottom: 5,
        position: "relative"  
    },
   
    reply : {
        backgroundColor: '#F7F7F9',
        borderRadius: 10,
        padding: 12,
        flexDirection: "row",
        paddingHorizontal: 8,
        fontFamily: "sfuilight",
        
    },

    replyTime: {
        color: "#7D848D", 
        fontSize: 12,
        fontFamily: "sfuilight",
        position: "absolute",
        bottom: -3,
        marginLeft: 8,
        
    },

    todayContainer :{
        backgroundColor: "#F7F7F9",
        width: "15%",
        marginHorizontal:"auto",
        marginTop: 12,
        borderRadius: 8
        
    },

    today: {
        textAlign: "center",
        padding: 8,
        fontFamily: "sfuilight",
        color: "#7D848D"
       
    },

    inputContainer: {
        bottom: 20,
        flexDirection: "row",
        width: "100%",
        alignItems: "center",
        paddingTop: 8,
    },

    input :{
    backgroundColor: "#F7F7F9",
    width: "90%",
    marginHorizontal: "auto",
    minHeight: 48,
    maxHeight: 120,
    borderRadius: 16,
    paddingLeft: 20,
    fontFamily: "sfuilight",
   
  },
})