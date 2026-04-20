import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Switch,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

interface NotifSetting {
  key: string;
  emoji: string;
  title: string;
  description: string;
}

const NOTIFICATION_SETTINGS: NotifSetting[] = [
  {
    key: 'trending',
    emoji: '🔥',
    title: 'Trending Events',
    description: 'Get notified when an event near you starts trending',
  },
  {
    key: 'nearby',
    emoji: '📍',
    title: 'Nearby Activity',
    description: 'Alerts when new events pop up within your radius',
  },
  {
    key: 'saved',
    emoji: '⭐',
    title: 'Saved Event Updates',
    description: 'Updates on events you\'ve bookmarked (post count, vibe changes)',
  },
  {
    key: 'friends',
    emoji: '👥',
    title: 'Friend Activity',
    description: 'When friends save or attend events near you',
  },
  {
    key: 'invites',
    emoji: '🎟️',
    title: 'Invite Codes',
    description: 'Notifications when someone uses your invite code',
  },
  {
    key: 'weekly',
    emoji: '📊',
    title: 'Weekly Digest',
    description: 'A weekly summary of the hottest events near your campus',
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<Record<string, boolean>>({
    trending: true,
    nearby: true,
    saved: true,
    friends: false,
    invites: true,
    weekly: false,
  });

  const [quietHours, setQuietHours] = useState(true);

  const toggleSetting = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const enabledCount = Object.values(settings).filter(Boolean).length;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>🔔 Notifications</Text>
        <Text style={styles.subtitle}>
          {enabledCount} of {NOTIFICATION_SETTINGS.length} enabled
        </Text>

        {/* Notification toggles */}
        {NOTIFICATION_SETTINGS.map((setting) => (
          <View key={setting.key} style={styles.settingRow}>
            <Text style={styles.settingEmoji}>{setting.emoji}</Text>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>{setting.title}</Text>
              <Text style={styles.settingDesc}>{setting.description}</Text>
            </View>
            <Switch
              value={settings[setting.key]}
              onValueChange={() => toggleSetting(setting.key)}
              trackColor={{ false: '#2a2a44', true: '#00d4ff44' }}
              thumbColor={settings[setting.key] ? '#00d4ff' : '#666'}
            />
          </View>
        ))}

        {/* Quiet hours */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quiet Hours</Text>
          <View style={styles.quietHoursRow}>
            <View style={styles.quietHoursInfo}>
              <Text style={styles.quietHoursLabel}>🌙 Do Not Disturb</Text>
              <Text style={styles.quietHoursDesc}>
                Mute all notifications from 2:00 AM – 8:00 AM
              </Text>
            </View>
            <Switch
              value={quietHours}
              onValueChange={setQuietHours}
              trackColor={{ false: '#2a2a44', true: '#00d4ff44' }}
              thumbColor={quietHours ? '#00d4ff' : '#666'}
            />
          </View>
        </View>

        {/* Sound preference */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Sound & Vibration</Text>
          {[
            { label: '🔊 Sound', desc: 'Play notification sounds' },
            { label: '📳 Vibration', desc: 'Vibrate on notifications' },
          ].map((item, i) => (
            <View key={i} style={styles.quietHoursRow}>
              <View style={styles.quietHoursInfo}>
                <Text style={styles.quietHoursLabel}>{item.label}</Text>
                <Text style={styles.quietHoursDesc}>{item.desc}</Text>
              </View>
              <Switch
                value={true}
                trackColor={{ false: '#2a2a44', true: '#00d4ff44' }}
                thumbColor="#00d4ff"
              />
            </View>
          ))}
        </View>

        {/* Info note */}
        <Text style={styles.infoNote}>
          💡 Notifications require push notification permissions on your device. You can manage these in your device settings.
        </Text>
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
    paddingTop: 50,
    paddingBottom: 100,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
    marginBottom: 20,
  },
  backBtnText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#777',
    marginBottom: 24,
  },
  // Setting rows
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  settingEmoji: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 12,
  },
  settingTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 3,
  },
  settingDesc: {
    color: '#777',
    fontSize: 12,
    lineHeight: 16,
  },
  // Section cards
  sectionCard: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginTop: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  quietHoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  quietHoursInfo: {
    flex: 1,
    marginRight: 12,
  },
  quietHoursLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 3,
  },
  quietHoursDesc: {
    color: '#666',
    fontSize: 12,
  },
  // Info
  infoNote: {
    color: '#444',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 18,
  },
});
