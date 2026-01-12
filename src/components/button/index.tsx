import React from 'react';
import { Pressable, StyleSheet, Text, Dimensions } from 'react-native';
import { Lucide } from '@react-native-vector-icons/lucide';

const FONT_SIZE = 40;
const width = Dimensions.get('window').width;

interface IButton {
  label: string | number;
  backgroundColor?: string;
  smaller?: boolean;
}

const Symbol = {
  '/': <Lucide name="divide" size={FONT_SIZE - 8} color="#fff" />,
  x: <Lucide name="x" size={FONT_SIZE - 8} color="#fff" />,
  '-': <Lucide name="minus" size={FONT_SIZE - 8} color="#fff" />,
  '+': <Lucide name="plus" size={FONT_SIZE - 8} color="#fff" />,
  '=': <Lucide name="equal" size={FONT_SIZE - 8} color="#fff" />,
  '%': <Lucide name="percent" size={FONT_SIZE - 8} color="#fff" />,
  '<': <Lucide name="delete" size={FONT_SIZE + 2} color="#fff" />,
};

const Button: React.FC<IButton> = ({
  backgroundColor = '#333',
  label,
  smaller,
}) => {
  const fontSize = smaller ? FONT_SIZE - 8 : FONT_SIZE;
  return (
    <Pressable style={[styles.container, { backgroundColor }]}>
      {Symbol[label as keyof typeof Symbol] || (
        <Text style={{ ...styles.text, fontSize }}>{label}</Text>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    borderRadius: '100%',
    height: width / 4 - 24,
    width: width / 4 - 24,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
  text: {
    color: '#fff',
    letterSpacing: -1,
    fontFamily: 'monospace',
  },
});

export default Button;
