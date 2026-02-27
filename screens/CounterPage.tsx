import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/AppTheme';

const { width } = Dimensions.get('window');

export default function CounterPage() {
  const [count, setCount] = useState(0);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const counterScale = useRef(new Animated.Value(1)).current;
  const plusBtnScale = useRef(new Animated.Value(1)).current;
  const minusBtnScale = useRef(new Animated.Value(1)).current;
  const resetBtnScale = useRef(new Animated.Value(1)).current;

  // Entrance animation on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Counter value change animation
  useEffect(() => {
    Animated.sequence([
      Animated.spring(counterScale, {
        toValue: 1.15,
        friction: 3,
        tension: 100,
        useNativeDriver: true,
      }),
      Animated.spring(counterScale, {
        toValue: 1,
        friction: 4,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [count]);

  const handleIncrement = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(plusBtnScale, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(plusBtnScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(count + 1);
  };

  const handleDecrement = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(minusBtnScale, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(minusBtnScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(count - 1);
  };

  const handleReset = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(resetBtnScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(resetBtnScale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setCount(0);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0],
              })}],
            },
          ]}
        >
          <Ionicons name="calculator" size={32} color={AppTheme.colors.primary} />
          <Text style={styles.headerTitle}>Simple Counter</Text>
          <Text style={styles.headerSubtitle}>Tap to count up or down</Text>
        </Animated.View>

        {/* Counter Display Card */}
        <Animated.View
          style={[
            styles.counterCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.counterIconContainer}>
            <Ionicons
              name="pulse"
              size={40}
              color={AppTheme.colors.primary}
              style={{ opacity: 0.3 }}
            />
          </View>

          <Animated.View style={{ transform: [{ scale: counterScale }] }}>
            <Text style={styles.counterValue}>{count}</Text>
          </Animated.View>

          <View style={styles.counterLabelContainer}>
            <Ionicons name="stats-chart" size={20} color={AppTheme.colors.textSecondary} />
            <Text style={styles.counterLabel}>Current Count</Text>
          </View>

          {/* Status indicator */}
          <View style={styles.statusContainer}>
            {count > 0 && (
              <View style={[styles.statusBadge, { backgroundColor: AppTheme.colors.success }]}>
                <Ionicons name="trending-up" size={16} color="#FFFFFF" />
                <Text style={styles.statusText}>Positive</Text>
              </View>
            )}
            {count < 0 && (
              <View style={[styles.statusBadge, { backgroundColor: AppTheme.colors.error }]}>
                <Ionicons name="trending-down" size={16} color="#FFFFFF" />
                <Text style={styles.statusText}>Negative</Text>
              </View>
            )}
            {count === 0 && (
              <View style={[styles.statusBadge, { backgroundColor: AppTheme.colors.disabled }]}>
                <Ionicons name="remove" size={16} color="#FFFFFF" />
                <Text style={styles.statusText}>Zero</Text>
              </View>
            )}
          </View>
        </Animated.View>

        {/* Control Buttons */}
        <Animated.View
          style={[
            styles.controlsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0],
              })}],
            },
          ]}
        >
          {/* Decrement Button */}
          <Animated.View style={{ transform: [{ scale: minusBtnScale }] }}>
            <TouchableOpacity
              style={[styles.button, styles.decrementButton]}
              onPress={handleDecrement}
              activeOpacity={0.8}
            >
              <Ionicons name="remove" size={32} color="#FFFFFF" />
              <Text style={styles.buttonText}>Decrease</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Increment Button */}
          <Animated.View style={{ transform: [{ scale: plusBtnScale }] }}>
            <TouchableOpacity
              style={[styles.button, styles.incrementButton]}
              onPress={handleIncrement}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={32} color="#FFFFFF" />
              <Text style={styles.buttonText}>Increase</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>

        {/* Reset Button */}
        <Animated.View
          style={[
            {
              opacity: fadeAnim,
              transform: [{ scale: resetBtnScale }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleReset}
            activeOpacity={0.8}
          >
            <Ionicons name="refresh" size={24} color={AppTheme.colors.primary} />
            <Text style={styles.resetButtonText}>Reset to Zero</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Info Footer */}
        <Animated.View
          style={[
            styles.footer,
            {
              opacity: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.6],
              }),
            },
          ]}
        >
          <Ionicons name="information-circle-outline" size={16} color={AppTheme.colors.textSecondary} />
          <Text style={styles.footerText}>Tap buttons to change the counter value</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppTheme.colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: AppTheme.spacing.xxl,
  },
  headerTitle: {
    fontSize: AppTheme.typography.fontSize.display,
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.text,
    marginTop: AppTheme.spacing.sm,
  },
  headerSubtitle: {
    fontSize: AppTheme.typography.fontSize.md,
    color: AppTheme.colors.textSecondary,
    marginTop: AppTheme.spacing.xs,
  },
  counterCard: {
    backgroundColor: AppTheme.colors.surface,
    borderRadius: AppTheme.borderRadius.xl,
    padding: AppTheme.spacing.xxl,
    alignItems: 'center',
    marginBottom: AppTheme.spacing.xl,
    ...AppTheme.elevation.lg,
  },
  counterIconContainer: {
    marginBottom: AppTheme.spacing.md,
  },
  counterValue: {
    fontSize: 80,
    fontWeight: AppTheme.typography.fontWeight.bold,
    color: AppTheme.colors.primary,
    marginVertical: AppTheme.spacing.md,
  },
  counterLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: AppTheme.spacing.sm,
  },
  counterLabel: {
    fontSize: AppTheme.typography.fontSize.md,
    color: AppTheme.colors.textSecondary,
    marginLeft: AppTheme.spacing.xs,
    fontWeight: AppTheme.typography.fontWeight.medium,
  },
  statusContainer: {
    marginTop: AppTheme.spacing.lg,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.md,
    paddingVertical: AppTheme.spacing.sm,
    borderRadius: AppTheme.borderRadius.full,
    ...AppTheme.elevation.sm,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: AppTheme.typography.fontSize.sm,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    marginLeft: AppTheme.spacing.xs,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: AppTheme.spacing.lg,
  },
  button: {
    width: (width - AppTheme.spacing.lg * 2 - AppTheme.spacing.md) / 2,
    paddingVertical: AppTheme.spacing.lg,
    borderRadius: AppTheme.borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...AppTheme.elevation.md,
  },
  incrementButton: {
    backgroundColor: AppTheme.colors.primary,
  },
  decrementButton: {
    backgroundColor: AppTheme.colors.error,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: AppTheme.typography.fontSize.lg,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    marginTop: AppTheme.spacing.xs,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppTheme.colors.surface,
    paddingVertical: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
    borderRadius: AppTheme.borderRadius.lg,
    borderWidth: 2,
    borderColor: AppTheme.colors.primary,
    ...AppTheme.elevation.sm,
  },
  resetButtonText: {
    color: AppTheme.colors.primary,
    fontSize: AppTheme.typography.fontSize.lg,
    fontWeight: AppTheme.typography.fontWeight.semibold,
    marginLeft: AppTheme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: AppTheme.spacing.xl,
  },
  footerText: {
    fontSize: AppTheme.typography.fontSize.sm,
    color: AppTheme.colors.textSecondary,
    marginLeft: AppTheme.spacing.xs,
  },
});
