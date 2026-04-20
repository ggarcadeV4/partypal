import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Switch,
  Linking,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  emoji: string;
}

export default function SafetyScreen() {
  const router = useRouter();
  const [shareLocation, setShareLocation] = useState(false);
  const [buddySystem, setBuddySystem] = useState(true);
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: '1', name: 'Campus Police', phone: '480-965-3456', emoji: '🚔' },
    { id: '2', name: 'SafeRide', phone: '480-965-1234', emoji: '🚐' },
  ]);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/[^0-9]/g, '')}`);
  };

  const handleAddContact = () => {
    if (newName.trim() && newPhone.trim()) {
      setContacts([
        ...contacts,
        {
          id: Date.now().toString(),
          name: newName.trim(),
          phone: newPhone.trim(),
          emoji: '👤',
        },
      ]);
      setNewName('');
      setNewPhone('');
      setShowAddContact(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Back</Text>
        </Pressable>

        {/* Header */}
        <Text style={styles.headerEmoji}>🛡️</Text>
        <Text style={styles.title}>Get Home Safe</Text>
        <Text style={styles.subtitle}>
          Your safety is our #1 priority. Use these tools when heading home.
        </Text>

        {/* Emergency Call */}
        <Pressable
          style={({ pressed }) => [
            styles.emergencyBtn,
            pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
          ]}
          onPress={() => handleCall('911')}
        >
          <Text style={styles.emergencyBtnEmoji}>🚨</Text>
          <View>
            <Text style={styles.emergencyBtnTitle}>Call 911</Text>
            <Text style={styles.emergencyBtnSub}>Emergency Services</Text>
          </View>
        </Pressable>

        {/* Quick contacts */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quick Contacts</Text>
          {contacts.map((contact) => (
            <View key={contact.id} style={styles.contactRow}>
              <Text style={styles.contactEmoji}>{contact.emoji}</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <Pressable
                style={({ pressed }) => [
                  styles.callBtn,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => handleCall(contact.phone)}
              >
                <Text style={styles.callBtnText}>📞 Call</Text>
              </Pressable>
            </View>
          ))}

          {showAddContact ? (
            <View style={styles.addContactForm}>
              <TextInput
                style={styles.addInput}
                placeholder="Name"
                placeholderTextColor="#555"
                value={newName}
                onChangeText={setNewName}
              />
              <TextInput
                style={styles.addInput}
                placeholder="Phone number"
                placeholderTextColor="#555"
                value={newPhone}
                onChangeText={setNewPhone}
                keyboardType="phone-pad"
              />
              <View style={styles.addBtnRow}>
                <Pressable
                  style={styles.addSaveBtn}
                  onPress={handleAddContact}
                >
                  <Text style={styles.addSaveBtnText}>Add Contact</Text>
                </Pressable>
                <Pressable
                  style={styles.addCancelBtn}
                  onPress={() => setShowAddContact(false)}
                >
                  <Text style={styles.addCancelBtnText}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <Pressable
              style={styles.addContactBtn}
              onPress={() => setShowAddContact(true)}
            >
              <Text style={styles.addContactBtnText}>+ Add Contact</Text>
            </Pressable>
          )}
        </View>

        {/* Safety features */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Safety Features</Text>

          <View style={styles.featureRow}>
            <View style={styles.featureInfo}>
              <Text style={styles.featureLabel}>📍 Share Live Location</Text>
              <Text style={styles.featureDesc}>
                Let trusted contacts see where you are in real-time
              </Text>
            </View>
            <Switch
              value={shareLocation}
              onValueChange={setShareLocation}
              trackColor={{ false: '#2a2a44', true: '#00ff8844' }}
              thumbColor={shareLocation ? '#00ff88' : '#666'}
            />
          </View>

          <View style={styles.featureRow}>
            <View style={styles.featureInfo}>
              <Text style={styles.featureLabel}>👥 Buddy System</Text>
              <Text style={styles.featureDesc}>
                Get notified if a friend hasn't checked in by a set time
              </Text>
            </View>
            <Switch
              value={buddySystem}
              onValueChange={setBuddySystem}
              trackColor={{ false: '#2a2a44', true: '#00ff8844' }}
              thumbColor={buddySystem ? '#00ff88' : '#666'}
            />
          </View>
        </View>

        {/* Safety tips */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          {[
            { emoji: '🚗', tip: 'Never ride with a stranger — use rideshare apps' },
            { emoji: '📱', tip: 'Keep your phone charged before going out' },
            { emoji: '🍹', tip: 'Never leave your drink unattended' },
            { emoji: '👥', tip: 'Go out with friends, come home with friends' },
            { emoji: '📍', tip: 'Share your location with a trusted contact' },
            { emoji: '🔊', tip: 'Trust your gut — if it feels wrong, leave' },
          ].map((item, i) => (
            <View key={i} style={styles.tipRow}>
              <Text style={styles.tipEmoji}>{item.emoji}</Text>
              <Text style={styles.tipText}>{item.tip}</Text>
            </View>
          ))}
        </View>

        {/* Rideshare shortcuts */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Get a Ride</Text>
          <View style={styles.rideRow}>
            <Pressable
              style={({ pressed }) => [
                styles.rideBtn,
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => Linking.openURL('uber://')}
            >
              <Text style={styles.rideBtnEmoji}>🚘</Text>
              <Text style={styles.rideBtnText}>Uber</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.rideBtn,
                pressed && { opacity: 0.7 },
              ]}
              onPress={() => Linking.openURL('lyft://')}
            >
              <Text style={styles.rideBtnEmoji}>🚗</Text>
              <Text style={styles.rideBtnText}>Lyft</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footerNote}>
          🛡️ Party Pal cares about your safety. Please party responsibly.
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
  headerEmoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  // Emergency
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#ff4d6a22',
    borderWidth: 2,
    borderColor: '#ff4d6a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  emergencyBtnEmoji: {
    fontSize: 36,
  },
  emergencyBtnTitle: {
    color: '#ff4d6a',
    fontSize: 22,
    fontWeight: '900',
  },
  emergencyBtnSub: {
    color: '#ff4d6a99',
    fontSize: 13,
    marginTop: 2,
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
  // Contacts
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  contactEmoji: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  contactPhone: {
    color: '#777',
    fontSize: 13,
  },
  callBtn: {
    backgroundColor: '#00ff8822',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#00ff8844',
  },
  callBtnText: {
    color: '#00ff88',
    fontSize: 13,
    fontWeight: '600',
  },
  addContactBtn: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
    borderStyle: 'dashed',
  },
  addContactBtnText: {
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: '600',
  },
  // Add contact form
  addContactForm: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1f1f33',
  },
  addInput: {
    backgroundColor: '#0d0d18',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2a2a44',
  },
  addBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  addSaveBtn: {
    flex: 1,
    backgroundColor: '#00d4ff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  addSaveBtnText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 14,
  },
  addCancelBtn: {
    flex: 1,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  addCancelBtnText: {
    color: '#888',
    fontSize: 14,
  },
  // Features
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  featureInfo: {
    flex: 1,
    marginRight: 12,
  },
  featureLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  featureDesc: {
    color: '#666',
    fontSize: 12,
    lineHeight: 16,
  },
  // Tips
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  tipEmoji: {
    fontSize: 18,
    width: 24,
    textAlign: 'center',
  },
  tipText: {
    flex: 1,
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
  },
  // Rideshare
  rideRow: {
    flexDirection: 'row',
    gap: 12,
  },
  rideBtn: {
    flex: 1,
    backgroundColor: '#0d0d18',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  rideBtnEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  rideBtnText: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
  },
  // Footer
  footerNote: {
    color: '#444',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
});
