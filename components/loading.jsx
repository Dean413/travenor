import { ActivityIndicator, StyleSheet, View } from "react-native"


const Loading = () => {
  return (
   <View style={styles.loadingOverlay}>
       <ActivityIndicator size="large" color="#fff" />
     </View>   
  )
}

export default Loading

const styles = StyleSheet.create({
   loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)"
  }
})