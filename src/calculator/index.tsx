import React, { useState } from 'react';
import { Easing, StyleSheet, Text, View } from 'react-native';

import FadeView from '../components/fade-view';
import Button from '../components/button';

const Calculator = () => {
  const [display, setDisplay] = useState('');

  return (
    <FadeView
      type="fade-in"
      style={styles.container}
      easing={Easing.step0}
      duration={500}
    >
      <View style={styles.main}>
        <View>
          <Text>{display}</Text>
        </View>
        <View style={styles.buttonContainer}>
          <View>
            <View style={styles.row}>
              <Button backgroundColor="#555" label={'<'} />
              <Button backgroundColor="#555" label={'AC'} smaller />
              <Button backgroundColor="#555" label={'%'} />
            </View>
            <View style={styles.row}>
              <Button label={7} />
              <Button label={8} />
              <Button label={9} />
            </View>
            <View style={styles.row}>
              <Button label={4} />
              <Button label={5} />
              <Button label={6} />
            </View>
            <View style={styles.row}>
              <Button label={1} />
              <Button label={2} />
              <Button label={3} />
            </View>
            <View style={styles.row}>
              <Button label={'+/-'} smaller />
              <Button label={0} />
              <Button label={'.'} />
            </View>
          </View>
          <View>
            <Button backgroundColor="rgb(231,147,35)" label={'/'} />
            <Button backgroundColor="rgb(231,147,35)" label={'x'} />
            <Button backgroundColor="rgb(231,147,35)" label={'-'} />
            <Button backgroundColor="rgb(231,147,35)" label={'+'} />
            <Button backgroundColor="rgb(231,147,35)" label={'='} />
          </View>
        </View>
      </View>
    </FadeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  main: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  row: {
    flexDirection: 'row',
  },
  buttonContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 16,
  },
});

export default Calculator;
