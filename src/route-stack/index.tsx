import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../splash-screen';
import Calculator from '../calculator';

export type RootStackParamList = {
  Splash: undefined;
  Calculator: undefined;
};

const Stack = createNativeStackNavigator();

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

export default RootStack;
