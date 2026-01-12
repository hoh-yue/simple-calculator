import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Calculator from './Calculator';
import SplashScreen from './SplashScreen';

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  Splash: undefined; // No params
  Calculator: undefined; // Params required
};

const RootStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: '#f4511e', // Set your desired color here
      },
    }}
  >
    <Stack.Screen
      name="Splash"
      component={SplashScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="Calculator"
      options={{ headerShown: false }}
      component={Calculator}
    />
  </Stack.Navigator>
);

const MyThemes = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#111',
  },
};

const App = () => {
  return (
    <NavigationContainer theme={MyThemes}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.container}>
        <RootStack />
      </SafeAreaView>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
});

export default App;
