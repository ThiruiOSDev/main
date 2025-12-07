/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from 'styled-components/native';
import { AppDrawerNavigator } from './src/ui/navigation/app-drawer-navigator';
import { theme } from './src/theme';

function App() {
  const setTheme = theme('main', 'default');

  return (
    <ThemeProvider theme={setTheme}>
      <SafeAreaProvider>
        <AppDrawerNavigator />
      </SafeAreaProvider>
     </ThemeProvider>
  );
}

export default App;
