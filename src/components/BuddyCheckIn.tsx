import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
  Easing,
} from 'react-native';

interface Props {
  eventId: string;
  eventTitle: string;
}

export default function BuddyCheckIn({ eventId, eventTitle }: Props) {
  const [buddies, setBuddies] = useState([
    { id: 'b1', name: 'Sarah K.', initial: 'S', color: '#ff4d6a', status: 'checked-in', lastSeen: '2 min ago' },
    { id: 'b2', name: 'Mike R.', initial: 'M', color: '#ffa726', status: 'checked-in', lastSeen: '5 min ago' },
    { id: 'b3', name: 'Ava T.', initial: 'A', color: '#00ff88', status: 'pending', lastSeen: 'waiting...' },
  ]);
  const [myStatus, setMyStatus] = useState<'none' | 'checked-in'>('none');
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  const handleCheckIn = () => {
    setMyStatus('checked-in');
    // Update Ava to checked-in after a delay to simulate response
    setTimeout(() => {
      setBuddies((prev) =>
        prev.map((b) =>
          b.id === 'b3' ? { ...b, status: 'checked-in', lastSeen: 'just now' } : b
        )
      );
    }, 2000);
  };

  const allCheckedIn = buddies.every((b) => b.status === 'checked-in') && myStatus === 'checked-in';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🤝 Buddy Check-In</Text>
        <View
          style={[
            styles.statusDot,
            { backgroundColor: allCheckedIn ? '#00ff88' : '#ffa726' },
          ]}
        />
      </View>

      <Text style={styles.subtitle}>
        Make sure your crew is safe and accounted for
      </Text>

      {/* Your status */}
      <View style={styles.myStatusRow}>
        <View style={[styles.buddyAvatar, { borderColor: '#00d4ff' }]}>
          <Text style={[styles.buddyInitial, { color: '#00d4ff' }]}>U</Text>
        </View>
        <View style={styles.buddyInfo}>
          <Text style={styles.buddyName}>You</Text>
          <Text style={styles.buddyLastSeen}>
            {myStatus === 'checked-in' ? '✅ Checked in' : '⏳ Not checked in'}
          </Text>
        </View>
        {myStatus === 'none' ? (
          <Pressable style={styles.checkInBtn} onPress={handleCheckIn}>
            <Text style={styles.checkInBtnText}>Check In</Text>
          </Pressable>
        ) : (
          <Text style={styles.checkedLabel}>✅</Text>
        )}
      </View>

      {/* Buddy list */}
      {buddies.map((buddy) => (
        <View key={buddy.id} style={styles.buddyRow}>
          <View style={[styles.buddyAvatar, { borderColor: buddy.color }]}>
            <Text style={[styles.buddyInitial, { color: buddy.color }]}>
              {buddy.initial}
            </Text>
          </View>
          <View style={styles.buddyInfo}>
            <Text style={styles.buddyName}>{buddy.name}</Text>
            <Text style={styles.buddyLastSeen}>
              {buddy.status === 'checked-in' ? `✅ ${buddy.lastSeen}` : `⏳ ${buddy.lastSeen}`}
            </Text>
          </View>
          {buddy.status === 'pending' && (
            <Animated.View
              style={[
                styles.pendingDot,
                {
                  opacity: pulseAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 1],
                  }),
                },
              ]}
            />
          )}
          {buddy.status === 'checked-in' && (
            <Text style={styles.checkedLabel}>✅</Text>
          )}
        </View>
      ))}

      {allCheckedIn && (
        <View style={styles.allSafeBanner}>
          <Text style={styles.allSafeText}>
            🎉 Everyone's accounted for! Have fun!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  subtitle: {
    color: '#555',
    fontSize: 12,
    marginBottom: 14,
  },
  myStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00d4ff11',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#00d4ff33',
    marginBottom: 8,
    gap: 10,
  },
  buddyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a2e',
    gap: 10,
  },
  buddyAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buddyInitial: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  buddyInfo: {
    flex: 1,
  },
  buddyName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buddyLastSeen: {
    color: '#666',
    fontSize: 11,
    marginTop: 1,
  },
  checkInBtn: {
    backgroundColor: '#00d4ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  checkInBtnText: {
    color: '#000',
    fontSize: 13,
    fontWeight: '800',
  },
  checkedLabel: {
    fontSize: 18,
  },
  pendingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ffa726',
  },
  allSafeBanner: {
    backgroundColor: '#00ff8818',
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#00ff8844',
    alignItems: 'center',
  },
  allSafeText: {
    color: '#00ff88',
    fontSize: 13,
    fontWeight: '700',
  },
});
