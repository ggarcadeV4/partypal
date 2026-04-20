import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  vibeScore: number;
  attendeeEstimate: number;
}

export default function PopularityGraph({ vibeScore, attendeeEstimate }: Props) {
  const hours = ['6pm', '7pm', '8pm', '9pm', '10pm', '11pm', 'Now'];
  const baseActivity = attendeeEstimate / 5;
  const data = hours.map((_, i) => {
    const growth = i <= 3
      ? Math.pow(i / 3, 1.5)
      : 0.7 + (vibeScore / 5) * 0.3;
    const noise = 0.85 + (i * 0.05);
    return Math.round(baseActivity * growth * noise * (vibeScore / 3));
  });

  const maxVal = Math.max(...data, 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📈 Activity Tonight</Text>
        <Text style={styles.peakLabel}>
          Peak: ~{Math.max(...data)} people
        </Text>
      </View>

      <View style={styles.graphArea}>
        {data.map((val, i) => {
          const heightPct = (val / maxVal) * 100;
          const isNow = i === data.length - 1;
          const barColor = isNow
            ? '#00d4ff'
            : i >= data.length - 3
            ? '#ffa726'
            : '#1f1f33';

          return (
            <View key={i} style={styles.barCol}>
              <Text style={[styles.barValue, isNow && styles.barValueNow]}>
                {val}
              </Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height: `${Math.max(heightPct, 5)}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.barLabel, isNow && styles.barLabelNow]}>
                {hours[i]}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#1f1f33' }]} />
          <Text style={styles.legendText}>Earlier</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ffa726' }]} />
          <Text style={styles.legendText}>Recent</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#00d4ff' }]} />
          <Text style={styles.legendText}>Now</Text>
        </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  peakLabel: {
    color: '#555',
    fontSize: 11,
  },
  graphArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    gap: 6,
    marginBottom: 12,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
  },
  barValue: {
    color: '#444',
    fontSize: 9,
    marginBottom: 4,
    fontWeight: '600',
  },
  barValueNow: {
    color: '#00d4ff',
    fontWeight: '800',
  },
  barTrack: {
    width: '100%',
    height: 80,
    backgroundColor: '#0d0d18',
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    color: '#444',
    fontSize: 9,
    marginTop: 4,
    fontWeight: '500',
  },
  barLabelNow: {
    color: '#00d4ff',
    fontWeight: '800',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: '#555',
    fontSize: 10,
  },
});
