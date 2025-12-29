import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Calculator = () => {
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.text}>Simple Calculator</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.bottomText}>by Jason Chan</Text>
        <Text style={styles.bottomText}>
          This is a research purpose project
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  footer: {
    margin: 16,
    alignItems: 'center',
  },
  bottomText: {
    fontSize: 12,
    opacity: 0.7,
    color: '#222',
    fontFamily: 'monospace',
  },
});

export default Calculator;
