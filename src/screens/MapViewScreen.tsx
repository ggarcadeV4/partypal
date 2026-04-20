import { StyleSheet, Text, View } from 'react-native';

export default function MapViewScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Party Map</Text>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.placeholderText}>Mapbox / react-native-maps will load here</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Dark mode by default
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    position: 'absolute',
    top: 60,
    zIndex: 10,
  },
  mapPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#262626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#666',
  },
});
