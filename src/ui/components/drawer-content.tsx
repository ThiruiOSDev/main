import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
// import { CircleCard } from './circle-card';
// import { SeparatorLine } from './separator-line';

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.container}>
        <Text style={styles.title}>My Custom Drawer</Text>

        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          {/* <CircleCard logoUrl="https://picsum.photos/200" title="Thiru" /> */}
        </View>
        {/* <SeparatorLine /> */}
        <TouchableOpacity onPress={() => props.navigation.navigate('Home')}>
          <Text style={styles.link}>Home</Text>
        </TouchableOpacity>
        {/* <SeparatorLine /> */}
        <TouchableOpacity onPress={() => props.navigation.navigate('Profile')}>
          <Text style={styles.link}>Profile</Text>
        </TouchableOpacity>
        {/* <SeparatorLine /> */}
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  link: { fontSize: 16, marginVertical: 10 },
});

export default CustomDrawerContent;
