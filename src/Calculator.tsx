import React, { PropsWithChildren, useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import FadeView from './components/fade-view';

const Calculator = () => {
  return (
    <FadeView
      type="fade-in"
      style={styles.container}
      easing={Easing.step0}
      duration={500}
    >
      <View style={styles.main}>
        <Text style={styles.text}>Calculator Screen</Text>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <Pressable
            style={{
              flex: 1,
              maxHeight: '33%',
              maxWidth: '33%',
              position: 'relative',
              backgroundColor: '#777',
            }}
          >
            <Text style={styles.text}>1</Text>
          </Pressable>
          <Pressable
            style={{
              flex: 1,
              maxHeight: '33%',
              maxWidth: '33%',
              position: 'relative',
              backgroundColor: '#777',
            }}
          >
            <Text style={styles.text}>1</Text>
          </Pressable>
          <Pressable
            style={{
              flex: 1,
              maxHeight: '33%',
              maxWidth: '33%',
              position: 'relative',
              backgroundColor: '#777',
            }}
          >
            <Text style={styles.text}>1</Text>
          </Pressable>
        </View>
      </View>
    </FadeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default Calculator;
