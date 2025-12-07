import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

type HeaderProps = {
  title: string;
  leftIcon?: any; // Pass image source for left icon (e.g., require('../assets/back.png'))
  onLeftPress?: () => void;
  rightIcons?: any[]; // Array of image sources for right icons
  onRightPress?: (index: number) => void;
};

export const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  onLeftPress,
  rightIcons = [],
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.side}>
        <TouchableOpacity onPress={onLeftPress}>
          {leftIcon ? (
            <Image source={leftIcon} style={styles.icon} />
          ) : (
            <Icon name={'menu'} size={32} />
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.side}>
        {rightIcons.map((icon, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => icon.onPress && icon.onPress()}
          >
            <Icon name={icon.icon} size={32} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
    // </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#e9f9edff',
  },
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderBottomColor: '#ccc',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  side: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'blue;',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#252525',
  },
  icon: {
    width: 32,
    height: 32,
    marginHorizontal: 4,
    resizeMode: 'contain',
    justifyContent: 'flex-start',
  },
});
