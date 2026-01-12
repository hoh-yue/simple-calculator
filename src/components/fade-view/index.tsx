import React, { PropsWithChildren, useEffect, useRef } from 'react';
import { Animated, Easing, EasingFunction, ViewStyle } from 'react-native';

const initialValue = {
  'fade-in': 0,
  'fade-out': 1,
};

const toValue = {
  'fade-in': 1,
  'fade-out': 0,
};

type FadeInViewProps = PropsWithChildren<{
  style?: ViewStyle;
  easing?: EasingFunction;
  type: 'fade-in' | 'fade-out';
  duration: number; // in milliseconds
}>;

const FadeView: React.FC<FadeInViewProps> = ({
  children,
  duration,
  easing,
  style,
  type,
}) => {
  const fadeAnim = useRef(new Animated.Value(initialValue[type])).current; // Initial value for opacity: 0
  const initialStyle: ViewStyle = { opacity: initialValue[type] };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: toValue[type],
      duration,
      easing: easing ?? Easing.exp,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={{ ...style, ...initialStyle, opacity: fadeAnim }}>
      {children}
    </Animated.View>
  );
};

export default FadeView;
