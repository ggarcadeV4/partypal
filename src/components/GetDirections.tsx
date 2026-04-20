import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Linking,
  Platform,
} from 'react-native';

interface Props {
  location: string;
  lat?: number;
  lng?: number;
}

type MapProvider = 'google' | 'apple' | 'waze';

const MAP_PROVIDERS: { key: MapProvider; label: string; emoji: string; color: string }[] = [
  { key: 'google', label: 'Google Maps', emoji: '🗺️', color: '#4285F4' },
  { key: 'apple', label: 'Apple Maps', emoji: '🍎', color: '#00d4ff' },
  { key: 'waze', label: 'Waze', emoji: '🚗', color: '#33ccff' },
];

function getDirectionsUrl(provider: MapProvider, location: string, lat?: number, lng?: number): string {
  const encoded = encodeURIComponent(location);

  if (lat && lng) {
    switch (provider) {
      case 'google':
        return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encoded}`;
      case 'apple':
        return `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=d`;
      case 'waze':
        return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
    }
  }

  switch (provider) {
    case 'google':
      return `https://www.google.com/maps/dir/?api=1&destination=${encoded}`;
    case 'apple':
      return `https://maps.apple.com/?daddr=${encoded}&dirflg=d`;
    case 'waze':
      return `https://waze.com/ul?q=${encoded}&navigate=yes`;
  }
}

export default function GetDirections({ location, lat, lng }: Props) {
  const [selectedProvider, setSelectedProvider] = useState<MapProvider>('google');
  const [showPicker, setShowPicker] = useState(false);

  const handleGetDirections = () => {
    const url = getDirectionsUrl(selectedProvider, location, lat, lng);
    Linking.openURL(url);
  };

  const currentProvider = MAP_PROVIDERS.find((p) => p.key === selectedProvider)!;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Get Directions</Text>
      <Text style={styles.locationText}>{location}</Text>

      {/* Map provider picker */}
      <View style={styles.providerRow}>
        {MAP_PROVIDERS.map((provider) => (
          <Pressable
            key={provider.key}
            style={[
              styles.providerBtn,
              selectedProvider === provider.key && [
                styles.providerBtnActive,
                { borderColor: provider.color + '88' },
              ],
            ]}
            onPress={() => setSelectedProvider(provider.key)}
          >
            <Text style={styles.providerEmoji}>{provider.emoji}</Text>
            <Text
              style={[
                styles.providerLabel,
                selectedProvider === provider.key && { color: provider.color },
              ]}
            >
              {provider.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* ETA estimate */}
      <View style={styles.etaRow}>
        <View style={styles.etaItem}>
          <Text style={styles.etaEmoji}>🚶</Text>
          <Text style={styles.etaValue}>12 min</Text>
          <Text style={styles.etaLabel}>Walk</Text>
        </View>
        <View style={styles.etaDivider} />
        <View style={styles.etaItem}>
          <Text style={styles.etaEmoji}>🚗</Text>
          <Text style={styles.etaValue}>4 min</Text>
          <Text style={styles.etaLabel}>Drive</Text>
        </View>
        <View style={styles.etaDivider} />
        <View style={styles.etaItem}>
          <Text style={styles.etaEmoji}>🚕</Text>
          <Text style={styles.etaValue}>~$8</Text>
          <Text style={styles.etaLabel}>Rideshare</Text>
        </View>
      </View>

      {/* Go button */}
      <Pressable
        style={[styles.goBtn, { backgroundColor: currentProvider.color }]}
        onPress={handleGetDirections}
      >
        <Text style={styles.goBtnText}>
          {currentProvider.emoji} Open in {currentProvider.label}
        </Text>
      </Pressable>

      {/* Rideshare shortcuts */}
      <View style={styles.rideshareRow}>
        <Pressable
          style={styles.rideshareBtn}
          onPress={() => {
            const url = `https://m.uber.com/ul/?action=setPickup&dropoff[formatted_address]=${encodeURIComponent(location)}`;
            Linking.openURL(url);
          }}
        >
          <Text style={styles.rideshareBtnText}>🚗 Uber</Text>
        </Pressable>
        <Pressable
          style={styles.rideshareBtn}
          onPress={() => {
            const url = `https://lyft.com/ride?destination[address]=${encodeURIComponent(location)}`;
            Linking.openURL(url);
          }}
        >
          <Text style={styles.rideshareBtnText}>🩷 Lyft</Text>
        </Pressable>
      </View>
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
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  locationText: {
    color: '#888',
    fontSize: 13,
    marginBottom: 14,
  },
  providerRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  providerBtn: {
    flex: 1,
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1f1f33',
  },
  providerBtnActive: {
    backgroundColor: '#0d0d2a',
  },
  providerEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  providerLabel: {
    color: '#666',
    fontSize: 10,
    fontWeight: '700',
  },
  etaRow: {
    flexDirection: 'row',
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  etaItem: {
    flex: 1,
    alignItems: 'center',
  },
  etaEmoji: {
    fontSize: 16,
    marginBottom: 2,
  },
  etaValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  etaLabel: {
    color: '#555',
    fontSize: 10,
    marginTop: 1,
  },
  etaDivider: {
    width: 1,
    backgroundColor: '#1f1f33',
  },
  goBtn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  goBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  rideshareRow: {
    flexDirection: 'row',
    gap: 8,
  },
  rideshareBtn: {
    flex: 1,
    backgroundColor: '#0d0d18',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  rideshareBtnText: {
    color: '#aaa',
    fontSize: 13,
    fontWeight: '700',
  },
});
