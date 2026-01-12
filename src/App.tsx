import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';

import RootStack from './route-stack';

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
