import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

interface FabAction {
  emoji: string;
  label: string;
  color: string;
  onPress: () => void;
}

export default function FloatingActionButton() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const actions: FabAction[] = [
    {
      emoji: '🛡️',
      label: 'Get Home Safe',
      color: '#00ff88',
      onPress: () => {
        toggle();
        router.push('/safety');
      },
    },
    {
      emoji: '🔔',
      label: 'Notifications',
      color: '#ffa726',
      onPress: () => {
        toggle();
        router.push('/notifications');
      },
    },
    {
      emoji: '🗺️',
      label: 'Map View',
      color: '#00d4ff',
      onPress: () => {
        toggle();
        router.push('/(tabs)/map');
      },
    },
  ];

  const toggle = () => {
    const toOpen = !open;
    setOpen(toOpen);

    Animated.parallel([
      Animated.spring(rotateAnim, {
        toValue: toOpen ? 1 : 0,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: toOpen ? 1 : 0,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(overlayAnim, {
        toValue: toOpen ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <>
      {/* Overlay */}
      {open && (
        <Pressable style={styles.overlay} onPress={toggle}>
          <Animated.View
            style={[styles.overlayBg, { opacity: overlayAnim }]}
          />
        </Pressable>
      )}

      {/* Action buttons */}
      {actions.map((action, i) => (
        <Animated.View
          key={i}
          style={[
            styles.actionContainer,
            {
              bottom: 90 + (i + 1) * 60,
              opacity: scaleAnim,
              transform: [
                {
                  translateY: scaleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
                { scale: scaleAnim },
              ],
            },
          ]}
        >
          <Pressable style={styles.actionLabelBtn} onPress={action.onPress}>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </Pressable>
          <Pressable
            style={[styles.actionBtn, { borderColor: action.color + '66' }]}
            onPress={action.onPress}
          >
            <Text style={styles.actionEmoji}>{action.emoji}</Text>
          </Pressable>
        </Animated.View>
      ))}

      {/* Main FAB */}
      <Pressable style={styles.fab} onPress={toggle}>
        <Animated.Text
          style={[styles.fabIcon, { transform: [{ rotate: rotation }] }]}
        >
          +
        </Animated.Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 998,
  },
  overlayBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  fab: {
    position: 'absolute',
    bottom: 85,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00d4ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#00d4ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    zIndex: 1000,
  },
  fabIcon: {
    color: '#000',
    fontSize: 30,
    fontWeight: '300',
    lineHeight: 32,
  },
  actionContainer: {
    position: 'absolute',
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 999,
  },
  actionLabelBtn: {
    backgroundColor: '#14141f',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  actionLabel: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#14141f',
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionEmoji: {
    fontSize: 20,
  },
});
