import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

const UNIVERSITIES = [
  {
    name: 'Arizona State University',
    short: 'ASU',
    emoji: '🔱',
    location: 'Tempe, AZ',
    lat: 33.4242,
    lng: -111.9281,
  },
  {
    name: 'University of Arizona',
    short: 'U of A',
    emoji: '🐻',
    location: 'Tucson, AZ',
    lat: 32.2319,
    lng: -110.9501,
  },
  {
    name: 'Grand Canyon University',
    short: 'GCU',
    emoji: '🦌',
    location: 'Phoenix, AZ',
    lat: 33.5088,
    lng: -112.1256,
  },
  {
    name: 'Northern Arizona University',
    short: 'NAU',
    emoji: '🌲',
    location: 'Flagstaff, AZ',
    lat: 35.1886,
    lng: -111.6536,
  },
  {
    name: 'University of California, Los Angeles',
    short: 'UCLA',
    emoji: '🐻',
    location: 'Los Angeles, CA',
    lat: 34.0689,
    lng: -118.4452,
  },
  {
    name: 'University of Southern California',
    short: 'USC',
    emoji: '✌️',
    location: 'Los Angeles, CA',
    lat: 34.0224,
    lng: -118.2851,
  },
  {
    name: 'University of Texas at Austin',
    short: 'UT Austin',
    emoji: '🤘',
    location: 'Austin, TX',
    lat: 30.2849,
    lng: -97.7341,
  },
  {
    name: 'University of Florida',
    short: 'UF',
    emoji: '🐊',
    location: 'Gainesville, FL',
    lat: 29.6436,
    lng: -82.3549,
  },
  {
    name: 'Ohio State University',
    short: 'OSU',
    emoji: '🌰',
    location: 'Columbus, OH',
    lat: 40.0067,
    lng: -83.0305,
  },
  {
    name: 'University of Michigan',
    short: 'UMich',
    emoji: '〽️',
    location: 'Ann Arbor, MI',
    lat: 42.2780,
    lng: -83.7382,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const filteredSchools = UNIVERSITIES.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.short.toLowerCase().includes(search.toLowerCase()) ||
      u.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleContinue = () => {
    // In production: save selected university to user profile in Supabase
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.emoji}>🎓</Text>
        <Text style={styles.title}>Select Your University</Text>
        <Text style={styles.subtitle}>
          We'll show you events happening near your campus
        </Text>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search universities..."
            placeholderTextColor="#555"
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
          />
        </View>

        {/* University list */}
        {filteredSchools.map((uni) => (
          <Pressable
            key={uni.short}
            style={[
              styles.uniCard,
              selected === uni.short && styles.uniCardSelected,
            ]}
            onPress={() => setSelected(uni.short)}
          >
            <Text style={styles.uniEmoji}>{uni.emoji}</Text>
            <View style={styles.uniInfo}>
              <Text style={styles.uniName}>{uni.name}</Text>
              <Text style={styles.uniLocation}>📍 {uni.location}</Text>
            </View>
            <View
              style={[
                styles.uniRadio,
                selected === uni.short && styles.uniRadioSelected,
              ]}
            >
              {selected === uni.short && (
                <View style={styles.uniRadioDot} />
              )}
            </View>
          </Pressable>
        ))}

        {filteredSchools.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No match found</Text>
            <Text style={styles.emptySubtext}>
              Try a different name or abbreviation
            </Text>
          </View>
        )}

        {/* Continue button */}
        <Pressable
          style={[
            styles.continueBtn,
            !selected && styles.continueBtnDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selected}
        >
          <Text
            style={[
              styles.continueBtnText,
              !selected && styles.continueBtnTextDisabled,
            ]}
          >
            {selected ? `Continue with ${selected}` : 'Select a university'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.skipBtn}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.skipBtnText}>Skip for now →</Text>
        </Pressable>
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
    padding: 24,
    paddingTop: 60,
    paddingBottom: 100,
  },
  emoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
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
  },
  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141f',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#fff',
    padding: 0,
  },
  // University cards
  uniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141f',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  uniCardSelected: {
    borderColor: '#00d4ff',
    backgroundColor: '#00d4ff0a',
  },
  uniEmoji: {
    fontSize: 28,
    width: 40,
    textAlign: 'center',
    marginRight: 14,
  },
  uniInfo: {
    flex: 1,
  },
  uniName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 3,
  },
  uniLocation: {
    color: '#777',
    fontSize: 12,
  },
  uniRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uniRadioSelected: {
    borderColor: '#00d4ff',
  },
  uniRadioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00d4ff',
  },
  // Empty
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtext: {
    color: '#555',
    fontSize: 13,
  },
  // Continue
  continueBtn: {
    backgroundColor: '#00d4ff',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  continueBtnDisabled: {
    backgroundColor: '#14141f',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  continueBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '800',
  },
  continueBtnTextDisabled: {
    color: '#555',
  },
  skipBtn: {
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 8,
  },
  skipBtnText: {
    color: '#555',
    fontSize: 14,
  },
});
