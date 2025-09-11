import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet } from 'react-native';
import About from './About';
import Instagram from './Instagram';
import Profile from './Profile';

const BottomNavigation = () => {
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ size, color, focused }) => {
                    let iconName;

                    if (route.name === "Instagram") {
                        iconName = 'logo-instagram';
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    } else if (route.name === "About") {
                        iconName = focused ? "information-circle" : "information-circle-outline";
                    }

                    return <Ionicons name={iconName} size={20} color={color} />;
                },
                // tabBarActiveTintColor: "tomato",
                tabBarInactiveTintColor: "gray",
                tabBarStyle: {// 
                    bottom: 20,                   // নিচ থেকে দূরত্ব
                    elevation: 5,                 // Android shadow
                    backgroundColor: '#ffffff',  // ব্যাকগ্রাউন্ড রং
                    borderRadius: 15,            // চারকোণা গোল
                    height: 60,                  // ট্যাব বারের উচ্চতা
                    shadowColor: '#000',         // iOS shadow
                    shadowOpacity: 0.06,
                    shadowOffset: { width: 0, height: 5 },
                    shadowRadius: 10,
                    borderTopWidth: 0,
                    width: "90%",
                    alignSelf: "center", 
                    // উপরের বর্ডার লাইন বাদ
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#333',
                    // textTransform: 'capitalize',
                    // letterSpacing: 1,
                    // textShadowColor: '#000',
                    // textShadowOffset: { width: 0, height: 1 },
                    // textShadowRadius: 1,
                    // paddingBottom: 4,
                  },
                  tabBarIconStyle: {
                    // marginTop: 5,
                    // width: 30,
                    // height: 30,
                    // borderRadius: 15,
                    // backgroundColor: '#f0f0f0',
                  }
                  
                  


            })}
        >
            <Tab.Screen name='Instagram' component={Instagram} options={{
                // //  tabBarIconStyle: {
                // //     marginTop: -5,
                // //     width: 30,
                // //     height: 30,
                // //     borderRadius: 15,
                // //     backgroundColor: '#f0f0f0',
                // //   }, 
                //   tabBarShowLabel: false,
            }} />
            <Tab.Screen name='Profile' component={Profile} />
            <Tab.Screen name='About' component={About} />
        </Tab.Navigator>
    );
};

export default BottomNavigation;

const styles = StyleSheet.create({});
