import { AntDesign, Feather, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts } from "expo-font";
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function TabLayout() {
   const [loaded, error] = useFonts(
        {
            geometr : require("../../assets/fonts/ufonts.com_geometr415-blk-bt-black.ttf"),
            regularsans:  require("../../assets/fonts/gillsansmt.ttf"),
            sfuidisplay: require("../../assets/fonts/sf-ui-display-semibold.otf"),
            sfuilight: require("../../assets/fonts/sf-ui-display-light.otf"),
            sfuimedium: require("../../assets/fonts/sf-ui-display-medium.otf")
        }
    )

  
  return (
    <View style={{flex: 1,backgroundColor: "white"}}>
      <Tabs 
      screenOptions={{ 
        tabBarActiveTintColor: '#24BAEC', 
        headerShown: false, 
        tabBarStyle: {
          height: 98,
          borderTopRightRadius: 50,
          borderTopLeftRadius: 50,
        },
        
        tabBarIconStyle: {
          marginTop: 20
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: "sfuilight",
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />
         
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color }) => <FontAwesome name="calendar" size={24} color={color} />
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Feather name="search" size={24} color="white" />,
          tabBarLabel: () => null,
          tabBarIconStyle: {
            backgroundColor: "#24BAEC",
            borderRadius: 50,
            width: 50,
            height: 50,
            marginTop: 16
          }
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarIcon: ({ color }) => <AntDesign name="message" size={24} color={color} />
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account" size={24} color={color} />
        }}
      />
    </Tabs>
    </View>
    
  );
}
