import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import { useEventStore } from '../../src/store/eventStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { session, signOut } = useAuthStore();
  const { savedEvents, unsaveEvent } = useEventStore();

  const userEmail = session?.user?.email || 'user@university.edu';
  const userName = userEmail.split('@')[0].replace(/[._]/g, ' ');
  const displayName =
    userName.charAt(0).toUpperCase() + userName.slice(1) || 'Party Pal Student';
  const initial = displayName.charAt(0).toUpperCase();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/login');
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + Info */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={styles.displayName}>{displayName}</Text>
          <Text style={styles.email}>{userEmail}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{savedEvents.length}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Nearby</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Attended</Text>
          </View>
        </View>

        {/* Quick Stats Dashboard */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>📊 This Week</Text>
          <View style={styles.dashRow}>
            <View style={styles.dashItem}>
              <Text style={styles.dashEmoji}>🎉</Text>
              <Text style={styles.dashValue}>3</Text>
              <Text style={styles.dashLabel}>Events</Text>
            </View>
            <View style={styles.dashDivider} />
            <View style={styles.dashItem}>
              <Text style={styles.dashEmoji}>⏱️</Text>
              <Text style={styles.dashValue}>8.5h</Text>
              <Text style={styles.dashLabel}>Hours Out</Text>
            </View>
            <View style={styles.dashDivider} />
            <View style={styles.dashItem}>
              <Text style={styles.dashEmoji}>🔥</Text>
              <Text style={styles.dashValue}>4.2</Text>
              <Text style={styles.dashLabel}>Avg Vibe</Text>
            </View>
            <View style={styles.dashDivider} />
            <View style={styles.dashItem}>
              <Text style={styles.dashEmoji}>👥</Text>
              <Text style={styles.dashValue}>12</Text>
              <Text style={styles.dashLabel}>Social Score</Text>
            </View>
          </View>
          <View style={styles.streakRow}>
            <Text style={styles.streakFire}>🔥</Text>
            <Text style={styles.streakText}>3-week streak! Keep going out to maintain it.</Text>
          </View>
        </View>

        {/* Achievement Badges */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>🏆 Achievements</Text>
          <View style={styles.badgeGrid}>
            {[
              { emoji: '🗺️', label: 'Explorer', desc: '5 events discovered', earned: true },
              { emoji: '🦉', label: 'Night Owl', desc: 'Active past 2 AM', earned: true },
              { emoji: '🦋', label: 'Social', desc: 'Shared 3 events', earned: false },
              { emoji: '⭐', label: 'Regular', desc: '10 events attended', earned: false },
              { emoji: '🔥', label: 'Trendsetter', desc: 'First to a trending event', earned: true },
              { emoji: '🛡️', label: 'Safe & Sound', desc: 'Used Get Home Safe', earned: false },
            ].map((b, i) => (
              <View
                key={i}
                style={[styles.badgeItem, !b.earned && styles.badgeItemLocked]}
              >
                <Text style={[styles.badgeEmoji, !b.earned && styles.badgeEmojiLocked]}>
                  {b.emoji}
                </Text>
                <Text style={[styles.badgeLabel, !b.earned && styles.badgeLabelLocked]}>
                  {b.label}
                </Text>
                <Text style={styles.badgeDesc}>{b.desc}</Text>
                {!b.earned && <Text style={styles.badgeLock}>🔒</Text>}
              </View>
            ))}
          </View>
        </View>

        {/* Saved Events */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>★ Saved Events</Text>
          {savedEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>☆</Text>
              <Text style={styles.emptyText}>No saved events yet</Text>
              <Text style={styles.emptySubtext}>
                Tap the ☆ on events to save them here
              </Text>
            </View>
          ) : (
            savedEvents.map((event) => (
              <Pressable
                key={event.id}
                style={styles.savedEventItem}
                onPress={() => router.push(`/event?id=${event.id}`)}
              >
                <View style={styles.savedEventInfo}>
                  <Text style={styles.savedEventTitle}>
                    {event.trending ? '🔥 ' : ''}
                    {event.title}
                  </Text>
                  <Text style={styles.savedEventMeta}>
                    {event.distance} • {event.postCount} posts
                  </Text>
                </View>
                <Pressable
                  style={styles.removeSaveBtn}
                  onPress={() => unsaveEvent(event.id)}
                  hitSlop={10}
                >
                  <Text style={styles.removeSaveBtnText}>✕</Text>
                </Pressable>
              </Pressable>
            ))
          )}
        </View>

        {/* Settings */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {[
            { icon: '📜', label: 'Event History', detail: 'Past events & ratings', route: '/history' },
            { icon: '🔒', label: 'Privacy & Security', detail: 'Location, data sharing', route: null },
            { icon: '📍', label: 'Location Preferences', detail: 'Radius, campus', route: null },
            { icon: '🔔', label: 'Notifications', detail: 'Trending alerts, nearby events', route: '/notifications' },
            { icon: '🎓', label: 'University Info', detail: userEmail.split('@')[1] || 'Not set', route: '/onboarding' },
          ].map((item, i) => (
            <Pressable
              key={i}
              style={({ pressed }) => [
                styles.settingsItem,
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => item.route && router.push(item.route as any)}
            >
              <View style={styles.settingsItemLeft}>
                <Text style={styles.settingsIcon}>{item.icon}</Text>
                <View>
                  <Text style={styles.settingsLabel}>{item.label}</Text>
                  <Text style={styles.settingsDetail}>{item.detail}</Text>
                </View>
              </View>
              <Text style={styles.settingsArrow}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* Safety button */}
        <Pressable
          style={({ pressed }) => [
            styles.safetyBtn,
            pressed && { opacity: 0.8 },
          ]}
          onPress={() => router.push('/safety')}
        >
          <Text style={styles.safetyBtnEmoji}>🛡️</Text>
          <View>
            <Text style={styles.safetyBtnTitle}>Get Home Safe</Text>
            <Text style={styles.safetyBtnSub}>Emergency contacts, rideshare, safety tips</Text>
          </View>
        </Pressable>

        {/* Sign Out */}
        <Pressable
          style={({ pressed }) => [
            styles.signOutBtn,
            pressed && { opacity: 0.7 },
          ]}
          onPress={handleSignOut}
        >
          <Text style={styles.signOutBtnText}>Sign Out</Text>
        </Pressable>

        <Text style={styles.versionText}>Party Pal v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  // Avatar
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#00d4ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#00d4ff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  displayName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    color: '#777',
    fontSize: 14,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#777',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#1f1f33',
  },
  // Sections
  sectionCard: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  // Empty state
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyEmoji: {
    fontSize: 32,
    color: '#555',
    marginBottom: 8,
  },
  emptyText: {
    color: '#888',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtext: {
    color: '#555',
    fontSize: 13,
  },
  // Saved events
  savedEventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  savedEventInfo: {
    flex: 1,
  },
  savedEventTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  savedEventMeta: {
    color: '#888',
    fontSize: 12,
  },
  removeSaveBtn: {
    padding: 8,
  },
  removeSaveBtnText: {
    color: '#ff4d6a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Settings
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingsIcon: {
    fontSize: 20,
    width: 28,
    textAlign: 'center',
  },
  settingsLabel: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  settingsDetail: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  settingsArrow: {
    color: '#555',
    fontSize: 22,
  },
  // Sign out
  signOutBtn: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderWidth: 1,
    borderColor: '#ff4d6a',
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 16,
  },
  signOutBtnText: {
    color: '#ff4d6a',
    fontSize: 16,
    fontWeight: '600',
  },
  versionText: {
    textAlign: 'center',
    color: '#333',
    fontSize: 12,
    marginBottom: 20,
  },
  // Safety
  safetyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#00ff8815',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#00ff8844',
  },
  safetyBtnEmoji: {
    fontSize: 28,
  },
  safetyBtnTitle: {
    color: '#00ff88',
    fontSize: 16,
    fontWeight: '700',
  },
  safetyBtnSub: {
    color: '#00ff8888',
    fontSize: 12,
    marginTop: 2,
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  badgeItem: {
    width: '30%',
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f33',
    position: 'relative',
  },
  badgeItemLocked: {
    opacity: 0.4,
  },
  badgeEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  badgeEmojiLocked: {
    opacity: 0.5,
  },
  badgeLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  badgeLabelLocked: {
    color: '#666',
  },
  badgeDesc: {
    color: '#555',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 3,
  },
  badgeLock: {
    position: 'absolute',
    top: 4,
    right: 4,
    fontSize: 10,
  },
  dashRow: {
    flexDirection: 'row',
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  dashItem: {
    flex: 1,
    alignItems: 'center',
  },
  dashEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  dashValue: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: '900',
  },
  dashLabel: {
    color: '#555',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  dashDivider: {
    width: 1,
    backgroundColor: '#1f1f33',
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff4d6a11',
    borderRadius: 10,
    padding: 10,
    gap: 8,
    borderWidth: 1,
    borderColor: '#ff4d6a33',
  },
  streakFire: {
    fontSize: 18,
  },
  streakText: {
    color: '#ff4d6a',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
});
