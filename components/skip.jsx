import { StyleSheet, Text, TouchableOpacity, useWindowDimensions } from "react-native"

const Skip = ({skip})=> {
    const {width, height} = useWindowDimensions()
    return(
        
        <TouchableOpacity onPress={skip}>
            <Text style={[styles.skip]}>Skip</Text>
        </TouchableOpacity>
   
    )
   
}

export default Skip

const styles = StyleSheet.create({
   
    skip: {
        fontSize: 18, 
        lineHeight: 24, 
        fontFamily: " regularsans", 
         
        color: "red"
    }

    
    
    
})