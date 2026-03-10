import { router } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Button from './button';



export default function OnboardScreen({sideTextVector, buttonText, backgroundImage, headerText, sideText, paragraph, vectorStyle, navigate, scrollOne, scrollTwo, scrollThree}) {
    const { width, height } = useWindowDimensions()
    return (
        <View style={styles.container}>
            <View style={{position: "relative"}}>
                <Image
                    source={backgroundImage}
                    style={[styles.imageStyle, {width: width}]}
                />

                 <TouchableOpacity onPress={()=> router.navigate("./user/sign-up")} style={{position: "absolute", top: 50, left: width/1.15}}>
                    <Text style={[styles.skip]}>Skip</Text>
                </TouchableOpacity>
                
                
            </View>

            <View style={{marginHorizontal: "auto", marginTop: 40, position: "relative", }}>
                <View style={{alignItems: "center"}}>
                   <Text style={{fontSize: 30, fontFamily: "geometr", textAlign: "center", width: 309, color: "#16181F", }}>
                     {headerText} 
                     <Text style={{color: "#FF7029"}}> {sideText}</Text>
                    </Text>
                    <Image source={sideTextVector} style={{width: 62, height: 10, position: "absolute", left: width/2.2, top: 70, ...vectorStyle}} />

                    <Text style={{width: 303, textAlign: "center", fontSize: 16, color:"#7D848D", fontFamily: "regularsans", lineHeight: 24, marginTop: 20}}>{paragraph}</Text> 
                </View>
                
                <View style={{display: "flex", flexDirection: "row", gap: 5, justifyContent: "center", marginTop: 50}}>
                    <View style={{width: 35, height: 7, backgroundColor: "#24BAEC", borderRadius: 16, ...scrollOne}}></View>
                    <View style={{width: 13, height: 7, backgroundColor: "#CAEAFF", borderRadius: 16, ...scrollTwo}}></View>
                    <View style={{width: 6, height: 7, backgroundColor: "#CAEAFF", borderRadius: 16, ...scrollThree}}></View>
                </View>

                <Button navigate={navigate} buttonText={buttonText} />
                
            </View>
        
        
                
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1, 
        backgroundColor: "white"
    }, 

    imageStyle: {
        height: 444,
        borderRadius: 30,
        resizeMode: "cover",
    },

    skip: {
        fontSize: 18, 
        lineHeight: 24, 
        fontFamily: " regularsans",   
        color: "#CAEAFF"
    }
    
    
})