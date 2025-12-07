import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Or your chosen icon library
import { TopLevelNavigator } from './top-level-navigator';

const Tab = createBottomTabNavigator();

export function TopTabNavigator() {
  const tabBarStyle = useBottomTabBarStyle();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color }) => (
          <Icon name={route.name.toLocaleLowerCase()} size={24} color={color} />
        ),
        tabBarLabelStyle: { fontSize: 12 },
        tabBarStyle: tabBarStyle,
      })}
    >
      <Tab.Screen name="Home" component={TopLevelNavigator} />
      <Tab.Screen name="Settings" component={TopLevelNavigator} />
      <Tab.Screen name="Contacts" component={TopLevelNavigator} />
      <Tab.Screen name="Announcement" component={TopLevelNavigator} />
      <Tab.Screen name="Favorite" component={TopLevelNavigator} />
    </Tab.Navigator>
  );
}

export const useBottomTabBarStyle = () => {
  const insets = useSafeAreaInsets();

  return useMemo(() => {
    return {
      elevation: 5,
      // height: unit(sizes.bottomNavigationBarHeight) + insets.top,
      paddingTop: unit(2),
      paddingBottom: insets.bottom,
      paddingLeft: unit(2),
      paddingRight: unit(2),
      pureHeight: unit(sizes.bottomNavigationBarHeight),
    };
  }, [insets.bottom]);
};

const UNIT = 4;

export function unit(size: number = 1): number {
  return size * UNIT;
}

const sizes = {
  gridColumnsCount: 12,
  gutter: 16,
  smallGutter: 8,
  textInput: {
    disabled: {
      outlineWidth: 1,
    },
    active: {
      outlineWidth: 1,
    },
  },
  pill: {
    outlineWidth: 1,
  },
  bottomNavigationBarHeight: 14,
};
