import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';

interface FriendActivity {
  id: string;
  name: string;
  initial: string;
  color: string;
  action: string;
  eventTitle: string;
  eventId: string;
  timeAgo: string;
}

const MOCK_FRIEND_ACTIVITY: FriendActivity[] = [
  {
    id: 'fa-1',
    name: 'Jake M.',
    initial: 'J',
    color: '#00d4ff',
    action: 'is going to',
    eventTitle: 'State Street Block Party',
    eventId: 'evt-2',
    timeAgo: '2m ago',
  },
  {
    id: 'fa-2',
    name: 'Sarah K.',
    initial: 'S',
    color: '#ff4d6a',
    action: 'saved',
    eventTitle: 'DJ Set – Rooftop Vibes',
    eventId: 'evt-4',
    timeAgo: '8m ago',
  },
  {
    id: 'fa-3',
    name: 'Mike R.',
    initial: 'M',
    color: '#ffa726',
    action: 'rated 🔥 Fire',
    eventTitle: 'Delta Sigma Pi – Syllabus Week Kickoff',
    eventId: 'evt-1',
    timeAgo: '12m ago',
  },
  {
    id: 'fa-4',
    name: 'Ava T.',
    initial: 'A',
    color: '#00ff88',
    action: 'is interested in',
    eventTitle: 'Kappa Alpha Theta – Bid Day Bash',
    eventId: 'evt-5',
    timeAgo: '18m ago',
  },
];

export default function FriendsActivity() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👥 Friends Activity</Text>
        <Text style={styles.liveLabel}>Live</Text>
      </View>

      {MOCK_FRIEND_ACTIVITY.map((activity, i) => (
        <Pressable
          key={activity.id}
          style={({ pressed }) => [
            styles.activityRow,
            i === MOCK_FRIEND_ACTIVITY.length - 1 && { borderBottomWidth: 0 },
            pressed && { opacity: 0.7 },
          ]}
          onPress={() =>
            router.push(`/event?id=${activity.eventId}`)
          }
        >
          <View
            style={[
              styles.avatar,
              { borderColor: activity.color },
            ]}
          >
            <Text style={[styles.avatarText, { color: activity.color }]}>
              {activity.initial}
            </Text>
          </View>

          <View style={styles.activityInfo}>
            <Text style={styles.activityText}>
              <Text style={styles.friendName}>{activity.name}</Text>{' '}
              {activity.action}{' '}
              <Text style={styles.eventName}>{activity.eventTitle}</Text>
            </Text>
            <Text style={styles.timeAgo}>{activity.timeAgo}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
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
  liveLabel: {
    color: '#00ff88',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  // Activity rows
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    color: '#aaa',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 3,
  },
  friendName: {
    color: '#fff',
    fontWeight: '700',
  },
  eventName: {
    color: '#00d4ff',
    fontWeight: '600',
  },
  timeAgo: {
    color: '#555',
    fontSize: 11,
  },
});
