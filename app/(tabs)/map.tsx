import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MapContent from '../../src/components/MapContent';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <MapContent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
});
