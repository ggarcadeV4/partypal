import { StyleSheet, Text, View } from 'react-native';

export default function ExploreFeed() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Live Parties Nearby</Text>
      <Text style={styles.subtitle}>Discover what's happening right now</Text>
      
      {/* Mock Event Card */}
      <View style={styles.eventCard}>
        <Text style={styles.eventTitle}>Delta Sigma Pi - Syllabus Week</Text>
        <Text style={styles.eventInfo}>0.2 miles away • 15+ posts in last hour</Text>
      </View>
      <View style={styles.eventCard}>
        <Text style={styles.eventTitle}>State Street Block Party</Text>
        <Text style={styles.eventInfo}>0.8 miles away • 40+ posts in last hour</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark mode by default
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaaaaa',
    marginBottom: 20,
  },
  eventCard: {
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  eventInfo: {
    fontSize: 14,
    color: '#00d4ff', // Vibrant neon cyan accent
    marginTop: 5,
  },
});
