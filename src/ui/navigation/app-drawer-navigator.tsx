import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { TopTabNavigator } from '../main/top-tab-navigator';
import { HomeScreen } from '../screen/home-screen';
import CustomDrawerContent from '../components/drawer-content';

const Drawer = createDrawerNavigator();

const renderDrawerContent = (props: any) => <CustomDrawerContent {...props} />;

export function AppDrawerNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          swipeEnabled: false,
        }}
        drawerContent={renderDrawerContent}
      >
        <Drawer.Screen
          name="Home"
          component={TopTabNavigator}
          options={{ headerShown: false }}
        />
        <Drawer.Screen name="Profile" component={HomeScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
