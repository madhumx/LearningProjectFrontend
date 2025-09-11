import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';
import CustomDrawerContent from './CustomDrawerContent';
import Main from './Main';
// import Setting from './Setting';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        // drawerActiveTintColor: 'tomato',
        drawerInactiveTintColor: 'gray',
        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '100',
          position:"absolute",
          bottom:-13
          
        },
        drawerStyle: {
          backgroundColor: '#fff',

        //   width: 260,
        
        },
        drawerItemStyle:{
            height:45,
            borderRadius:7
        }
      }}
    >
      <Drawer.Screen
        name="Main"
        component={Main}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: '100',
            position:"absolute",
            bottom:-15
            
          },
        }}
      />
      {/* <Drawer.Screen
        name="Setting"
        component={Setting}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
          drawerLabelStyle: {
            fontSize: 15,
            fontWeight: '100',
            position:"absolute",
            bottom:-13
            
          },
        }}
      /> */}
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
