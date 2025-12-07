import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackHeaderProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { HomeScreen } from '../screen/home-screen';
import { SettingsScreen } from '../screen/settings-screen';
import { ContentScreen } from '../screen/content-screen';
import { SearchScreen } from '../screen/search-screen';
import { ComponentScreen } from '../screen/component-screen';
import { WedIdeasScreen } from '../screen/wed-ideas-screen';
import { WeddingScreen } from '../screen/wedding-screen';
import { TrendingTodayScreen } from '../screen/trending-today-screen';
import { VenuesScreen } from '../screen/venues-screen';
import { PhotographersScreen } from '../screen/photographers-screen';
import { Header } from '../components/header';
import { AssetMapping } from '../components/assets-mapping';
import { ReactNode } from 'react';

export type RootDrawerParamList = {
  ScreenA: undefined;
  DetailScreen: undefined;
  SearchScreen: undefined;
  WeddingScreen: undefined;
  WedIdeasScreen: undefined;
  TrendingToday: undefined;
  Venues: undefined;
  Photographer: undefined;
};
const Stack = createNativeStackNavigator();
type NavigationProps = DrawerNavigationProp<RootDrawerParamList, 'ScreenA'>;

function TabHeader({
  routeName,
  isBack,
}: {
  routeName: string;
  isBack?: boolean;
}) {
  const navigation = useNavigation<NavigationProps>();
  return (
    <Header
      title={routeName}
      leftIcon={isBack ? AssetMapping.arrow_left : undefined}
      onLeftPress={() => {
        if (isBack) {
          navigation.goBack();
        } else {
          navigation.toggleDrawer && navigation.toggleDrawer();
        }
      }}
      rightIcons={[
        {
          icon: 'search',
          onPress: () => {
            navigation.navigate('SearchScreen');
          },
        },
        { icon: 'man', onPress: () => {} },
      ]}
      onRightPress={(_idx: any) => {
        /* handle right icon press */
      }}
    />
  );
}

function ScreenAHeader({ navigation }: { navigation: any }) {
  return <TabHeader routeName="" isBack={navigation.canGoBack()} />;
}

function DetailScreenHeader({ navigation }: { navigation: any }) {
  return <TabHeader routeName="DetailScreen" isBack={navigation.canGoBack()} />;
}

function DetailsHeader({ navigation }: { navigation: any }) {
  return <TabHeader routeName="Details" isBack={navigation.canGoBack()} />;
}

export function TopLevelNavigator() {
    function renderStatusBarHeader(props: NativeStackHeaderProps): ReactNode {
        throw new Error('Function not implemented.');
    }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack.Navigator
        screenOptions={{
          header: renderStatusBarHeader,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="ScreenA"
          component={HomeScreen}
          options={{
            headerShown: true,
            header: ScreenAHeader,
            title: '',
          }}
        />
        <Stack.Screen
          name="DetailScreen"
          component={SettingsScreen}
          options={{
            headerShown: true,
            header: DetailScreenHeader,
          }}
        />
        <Stack.Screen
          name="Details"
          component={ContentScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="SearchScreen"
          component={SearchScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="ComponentScreen"
          component={ComponentScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="WedIdeasScreen"
          component={WedIdeasScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="WeddingScreen"
          component={WeddingScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="TrendingToday"
          component={TrendingTodayScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="Venues"
          component={VenuesScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
        <Stack.Screen
          name="Photographers"
          component={PhotographersScreen}
          options={{
            headerShown: true,
            header: DetailsHeader,
          }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
}
