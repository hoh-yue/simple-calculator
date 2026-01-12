import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import FadeView from '../components/fade-view';
import { RootStackParamList } from '../route-stack';

const SplashScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    setTimeout(() => {
      navigation.navigate('Calculator');
    }, 1000);
  }, []);

  return (
    <FadeView type="fade-out" style={styles.container} duration={1500}>
      <View style={styles.main}>
        <Text style={styles.text}>Simple Calculator</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.bottomText}>
          This is a research purpose project
        </Text>
      </View>
    </FadeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#ccc',
    fontSize: 20,
    fontFamily: 'monospace',
  },
  footer: {
    margin: 16,
    alignItems: 'center',
  },
  bottomText: {
    fontSize: 12,
    opacity: 0.7,
    color: '#333',
    fontFamily: 'monospace',
  },
});

export default SplashScreen;
