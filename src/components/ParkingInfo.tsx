import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  tags?: string[];
  location: string;
}

interface ParkingOption {
  emoji: string;
  label: string;
  detail: string;
  price: string;
  color: string;
}

const TAG_PARKING: Record<string, ParkingOption[]> = {
  'Greek Life': [
    { emoji: '🅿️', label: 'Street Parking', detail: 'Limited — fills up fast', price: 'Free', color: '#00ff88' },
    { emoji: '🚕', label: 'Rideshare', detail: 'Best option for Greek Row', price: '~$8', color: '#00d4ff' },
  ],
  'Block Party': [
    { emoji: '🚫', label: 'No Parking', detail: 'Streets may be blocked off', price: '—', color: '#ff4d6a' },
    { emoji: '🚶', label: 'Walk / Bike', detail: 'Park a few blocks away', price: 'Free', color: '#00ff88' },
    { emoji: '🚕', label: 'Rideshare Drop-off', detail: 'Get dropped at the nearest corner', price: '~$10', color: '#00d4ff' },
  ],
  'Car Meet': [
    { emoji: '🅿️', label: 'Lot Parking', detail: 'Park in spectator area — NOT show area', price: 'Free', color: '#00ff88' },
    { emoji: '🏎️', label: 'Show Parking', detail: 'For registered show cars only', price: 'Free', color: '#ffa726' },
  ],
  'Car Show': [
    { emoji: '🅿️', label: 'Event Lot', detail: 'Designated spectator parking', price: '$5-10', color: '#ffa726' },
    { emoji: '🚌', label: 'Shuttle', detail: 'Check event page for shuttle stops', price: 'Free', color: '#00d4ff' },
  ],
  'Bikes': [
    { emoji: '🚴', label: 'Bike Rack', detail: 'Lock up at the trailhead', price: 'Free', color: '#00ff88' },
    { emoji: '🔒', label: 'Bring a Lock', detail: 'U-lock recommended', price: '—', color: '#ffa726' },
  ],
  'Motorcycles': [
    { emoji: '🏍️', label: 'MC Parking', detail: 'Park in designated motorcycle spots', price: 'Free', color: '#00ff88' },
    { emoji: '🔗', label: 'Lock It Up', detail: 'Disc lock or chain recommended', price: '—', color: '#ffa726' },
  ],
  'Bar Scene': [
    { emoji: '🅿️', label: 'Public Garage', detail: 'Mill Ave parking structures', price: '$5-8', color: '#ffa726' },
    { emoji: '🚕', label: 'Uber/Lyft', detail: 'Don\'t drive after drinking', price: '~$12', color: '#00d4ff' },
  ],
  'Rooftop': [
    { emoji: '🅿️', label: 'Valet', detail: 'Often available at upscale venues', price: '$10-20', color: '#e040fb' },
    { emoji: '🚕', label: 'Rideshare', detail: 'Easiest option downtown', price: '~$10', color: '#00d4ff' },
  ],
};

const DEFAULT_PARKING: ParkingOption[] = [
  { emoji: '🅿️', label: 'Street Parking', detail: 'Check signs for hours', price: 'Free-$3', color: '#00ff88' },
  { emoji: '🚕', label: 'Rideshare', detail: 'Safest option for night events', price: '~$10', color: '#00d4ff' },
];

export default function ParkingInfo({ tags = [], location }: Props) {
  let options: ParkingOption[] | null = null;
  for (const tag of tags) {
    if (TAG_PARKING[tag]) {
      options = TAG_PARKING[tag];
      break;
    }
  }
  if (!options) options = DEFAULT_PARKING;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🅿️ Parking & Transport</Text>
      </View>

      {options.map((opt, i) => (
        <View key={i} style={styles.optionRow}>
          <Text style={styles.optionEmoji}>{opt.emoji}</Text>
          <View style={styles.optionInfo}>
            <Text style={styles.optionLabel}>{opt.label}</Text>
            <Text style={styles.optionDetail}>{opt.detail}</Text>
          </View>
          <View style={[styles.priceBadge, { borderColor: opt.color + '44', backgroundColor: opt.color + '12' }]}>
            <Text style={[styles.priceText, { color: opt.color }]}>{opt.price}</Text>
          </View>
        </View>
      ))}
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
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d0d18',
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#1a1a2e',
  },
  optionEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  optionInfo: {
    flex: 1,
  },
  optionLabel: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  optionDetail: {
    color: '#666',
    fontSize: 11,
  },
  priceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '800',
  },
});
