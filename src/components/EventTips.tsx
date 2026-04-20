import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  tags?: string[];
  vibe: string;
}

const TAG_TIPS: Record<string, string[]> = {
  'Greek Life': [
    '💡 Bring your student ID — may be checked at the door',
    '🚗 Parking is limited on Greek Row — rideshare recommended',
    '🔊 Expect loud music after 10pm',
  ],
  'Block Party': [
    '👟 Wear comfortable shoes — lots of walking',
    '💧 Stay hydrated — outdoor events get hot',
    '📱 Save a meeting spot in case you lose your group',
  ],
  'Bar Scene': [
    '🪪 Bring a valid ID — they WILL check',
    '💵 Some places are cash only for cover',
    '🚕 Don\'t drive — plan your ride home before going out',
  ],
  'Rooftop': [
    '🧥 Bring a layer — rooftops get windy at night',
    '📸 Great photo ops — charge your phone',
    '⏰ Arrive early for the best spots',
  ],
  'DJ': [
    '👂 Consider earplugs if close to speakers',
    '💃 Wear shoes you can dance in',
    '🔋 Charge your phone for videos',
  ],
  'Karaoke': [
    '🎤 Sign up early — queues fill fast',
    '🍻 Drink specials usually before midnight',
    '🎵 Pick a crowd-pleaser for your first song',
  ],
  'Outdoor': [
    '🧴 Sunscreen if daytime, bug spray if evening',
    '🪑 Consider bringing a blanket or camp chair',
    '🌧️ Check weather — no rain date guaranteed',
  ],
  'Cars': [
    '🏎️ Park in designated spectator areas only',
    '📸 Ask before touching or leaning on cars',
    '🔊 Expect loud exhaust — bring earplugs if sensitive',
  ],
  'Car Meet': [
    '🅿️ Arrive early for the best parking spots',
    '🚫 No burnouts or revving — keep it clean',
    '📱 Great photo ops — bring a camera or gimbal',
  ],
  'Car Show': [
    '👀 Don\'t touch the cars — look with your eyes',
    '🕶️ Bring sunglasses for outdoor shows',
    '💵 Bring cash for food trucks and merch',
  ],
  'Bikes': [
    '🚴 Bring lights — required for night rides',
    '⛑️ Helmets strongly recommended',
    '💧 Bring water — group rides can be long',
  ],
  'Motorcycles': [
    '🏍️ Full gear required — helmet, jacket, gloves',
    '⛽ Top off your tank before the group ride',
    '📱 Download the route — cell service may be spotty',
  ],
};

function getDefaultTips(vibe: string): string[] {
  const score = (vibe.match(/🔥/g) || []).length;
  if (score >= 4) {
    return [
      '🎉 This is a HIGH energy event — come ready to party',
      '🔋 Charge your phone — you\'ll want photos',
      '👯 Bring your crew — strength in numbers',
    ];
  }
  return [
    '✅ Seems chill — great for a low-key night',
    '🕐 Show up on time — smaller events peak early',
    '📱 Share your location with a friend',
  ];
}

export default function EventTips({ tags = [], vibe }: Props) {
  let tips: string[] = [];
  for (const tag of tags) {
    if (TAG_TIPS[tag]) {
      tips = TAG_TIPS[tag];
      break;
    }
  }
  if (tips.length === 0) tips = getDefaultTips(vibe);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💡 Pro Tips</Text>
      {tips.map((tip, i) => (
        <View key={i} style={styles.tipRow}>
          <Text style={styles.tipText}>{tip}</Text>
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
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  tipRow: {
    backgroundColor: '#0d0d18',
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#1a1a2e',
  },
  tipText: {
    color: '#bbb',
    fontSize: 13,
    lineHeight: 18,
  },
});
