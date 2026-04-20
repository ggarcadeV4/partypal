import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  tags?: string[];
  vibeScore: number;
  distance: string;
}

interface CostItem {
  emoji: string;
  label: string;
  estimate: string;
  color: string;
}

function getCosts(tags: string[], vibeScore: number, distance: string): CostItem[] {
  const dist = parseFloat(distance) || 1;
  const rideshare = Math.max(5, Math.round(dist * 6 + 3));
  const items: CostItem[] = [];

  // Cover / entry
  if (tags.includes('Car Show')) {
    items.push({ emoji: '🎟️', label: 'Entry Fee', estimate: '$5–15', color: '#ffa726' });
  } else if (tags.includes('Bar Scene') || tags.includes('Rooftop')) {
    items.push({ emoji: '🎟️', label: 'Cover Charge', estimate: '$10–20', color: '#ffa726' });
  } else if (tags.includes('Greek Life') || tags.includes('Sorority')) {
    items.push({ emoji: '🎟️', label: 'Cover / Entry', estimate: 'Free–$5', color: '#00ff88' });
  } else {
    items.push({ emoji: '🎟️', label: 'Entry', estimate: 'Free', color: '#00ff88' });
  }

  // Drinks / food
  if (tags.includes('Bar Scene') || tags.includes('Rooftop') || tags.includes('Karaoke')) {
    items.push({ emoji: '🍺', label: 'Drinks (2–3)', estimate: '$18–30', color: '#ff4d6a' });
  } else if (tags.includes('Car Meet') || tags.includes('Car Show') || tags.includes('Block Party')) {
    items.push({ emoji: '🍔', label: 'Food Trucks', estimate: '$8–15', color: '#ffa726' });
  } else if (vibeScore >= 3) {
    items.push({ emoji: '🍻', label: 'Drinks', estimate: '$10–20', color: '#ffa726' });
  }

  // Transport
  items.push({ emoji: '🚕', label: 'Rideshare (round trip)', estimate: `~$${rideshare * 2}`, color: '#00d4ff' });

  // Total estimate
  const lowTotal = tags.includes('Car Meet') || tags.includes('Bikes') || tags.includes('Motorcycles')
    ? rideshare * 2 + 8
    : rideshare * 2 + 15;
  const highTotal = tags.includes('Rooftop')
    ? rideshare * 2 + 50
    : rideshare * 2 + 35;

  items.push({ emoji: '💰', label: 'Estimated Total', estimate: `$${lowTotal}–${highTotal}`, color: '#e040fb' });

  return items;
}

export default function CostEstimate({ tags = [], vibeScore, distance }: Props) {
  const costs = getCosts(tags, vibeScore, distance);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💸 Cost Estimate</Text>
        <Text style={styles.subtitle}>Budget your night</Text>
      </View>

      {costs.map((item, i) => {
        const isTotal = i === costs.length - 1;
        return (
          <View key={i} style={[styles.row, isTotal && styles.totalRow]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={[styles.label, isTotal && styles.totalLabel]}>{item.label}</Text>
            <Text style={[styles.estimate, { color: item.color }, isTotal && styles.totalEstimate]}>
              {item.estimate}
            </Text>
          </View>
        );
      })}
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
    marginBottom: 14,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: '#555',
    fontSize: 11,
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a2e',
  },
  totalRow: {
    borderBottomWidth: 0,
    borderTopWidth: 2,
    borderTopColor: '#1f1f33',
    marginTop: 4,
    paddingTop: 12,
  },
  emoji: {
    fontSize: 18,
    marginRight: 10,
    width: 26,
  },
  label: {
    flex: 1,
    color: '#999',
    fontSize: 13,
  },
  totalLabel: {
    color: '#fff',
    fontWeight: '800',
  },
  estimate: {
    fontSize: 14,
    fontWeight: '700',
  },
  totalEstimate: {
    fontSize: 16,
    fontWeight: '900',
  },
});
