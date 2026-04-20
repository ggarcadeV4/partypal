import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

interface Attendee {
  initial: string;
  color: string;
  name: string;
}

interface Props {
  eventId: string;
  estimate: number;
}

const MOCK_ATTENDEES: Attendee[] = [
  { initial: 'J', color: '#00d4ff', name: 'Jake M.' },
  { initial: 'S', color: '#ff4d6a', name: 'Sarah K.' },
  { initial: 'M', color: '#ffa726', name: 'Mike R.' },
  { initial: 'A', color: '#00ff88', name: 'Ava T.' },
  { initial: 'L', color: '#e040fb', name: 'Lena C.' },
  { initial: 'D', color: '#64b5f6', name: 'Derek W.' },
  { initial: 'R', color: '#ffd54f', name: 'Rachel P.' },
  { initial: 'T', color: '#ff8a65', name: 'Tyler B.' },
];

export default function WhosGoing({ eventId, estimate }: Props) {
  const displayed = MOCK_ATTENDEES.slice(0, 6);
  const remaining = Math.max(0, estimate - displayed.length);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎟️ Who's Going</Text>
        <Text style={styles.count}>~{estimate} people</Text>
      </View>

      <View style={styles.avatarStack}>
        {displayed.map((a, i) => (
          <View
            key={i}
            style={[
              styles.stackAvatar,
              { borderColor: a.color, left: i * 28, zIndex: 10 - i },
            ]}
          >
            <Text style={[styles.stackAvatarText, { color: a.color }]}>
              {a.initial}
            </Text>
          </View>
        ))}
        {remaining > 0 && (
          <View
            style={[
              styles.stackAvatar,
              styles.moreAvatar,
              { left: displayed.length * 28, zIndex: 1 },
            ]}
          >
            <Text style={styles.moreText}>+{remaining}</Text>
          </View>
        )}
      </View>

      <View style={styles.namesRow}>
        {displayed.slice(0, 3).map((a, i) => (
          <Text key={i} style={styles.namePill}>
            {a.name}
          </Text>
        ))}
        {displayed.length > 3 && (
          <Text style={styles.andMore}>
            & {estimate - 3} others
          </Text>
        )}
      </View>

      <Pressable style={styles.inviteBtn}>
        <Text style={styles.inviteBtnText}>📩 Invite Friends</Text>
      </Pressable>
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
    marginBottom: 14,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  count: {
    color: '#666',
    fontSize: 12,
  },
  avatarStack: {
    flexDirection: 'row',
    height: 40,
    marginBottom: 14,
    position: 'relative',
  },
  stackAvatar: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    backgroundColor: '#0d0d18',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stackAvatarText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  moreAvatar: {
    borderColor: '#444',
    backgroundColor: '#1a1a2e',
  },
  moreText: {
    color: '#888',
    fontSize: 11,
    fontWeight: '700',
  },
  namesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  namePill: {
    color: '#aaa',
    fontSize: 12,
    backgroundColor: '#0d0d18',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  andMore: {
    color: '#555',
    fontSize: 12,
    alignSelf: 'center',
  },
  inviteBtn: {
    backgroundColor: '#00d4ff18',
    borderWidth: 1,
    borderColor: '#00d4ff33',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  inviteBtnText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '700',
  },
});
