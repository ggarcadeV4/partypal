import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  vibe: string;
  tags?: string[];
}

const DRESS_CODES: Record<string, { label: string; emoji: string; desc: string; color: string }> = {
  'Greek Life': { label: 'Theme Night', emoji: '🎭', desc: 'Themed outfits or letters', color: '#ff4d6a' },
  'Block Party': { label: 'Casual', emoji: '👕', desc: 'Anything goes — just be comfy', color: '#00d4ff' },
  'Bar Scene': { label: 'Smart Casual', emoji: '👔', desc: 'Nice jeans + clean top', color: '#ffa726' },
  'Rooftop': { label: 'Upscale Casual', emoji: '🥂', desc: 'Dress to impress', color: '#e040fb' },
  'DJ': { label: 'Party Fit', emoji: '💃', desc: 'Club/rave energy', color: '#00ff88' },
  'Sorority': { label: 'Theme Night', emoji: '🎀', desc: 'Check the theme!', color: '#ff69b4' },
  'Live Music': { label: 'Chill', emoji: '🎸', desc: 'Relaxed & laid-back', color: '#64b5f6' },
  'Karaoke': { label: 'Anything Goes', emoji: '🎤', desc: 'No dress code!', color: '#ffd54f' },
  'Outdoor': { label: 'Comfortable', emoji: '🌿', desc: 'Weather-appropriate', color: '#66bb6a' },
  'Cars': { label: 'Casual / Car Tee', emoji: '🏎️', desc: 'Rep your brand or go comfy', color: '#4285F4' },
  'Car Meet': { label: 'Streetwear', emoji: '🧢', desc: 'Streetwear or car merch', color: '#ffa726' },
  'Car Show': { label: 'Clean Casual', emoji: '🕶️', desc: 'Look sharp for the show', color: '#e040fb' },
  'Bikes': { label: 'Athletic / Casual', emoji: '🚴', desc: 'Comfortable riding gear', color: '#00ff88' },
  'Motorcycles': { label: 'Riding Gear', emoji: '🏍️', desc: 'Helmet, jacket, boots', color: '#ff4d6a' },
};

function getDefaultDressCode(vibe: string) {
  const score = (vibe.match(/🔥/g) || []).length;
  if (score >= 4)
    return { label: 'Go All Out', emoji: '🔥', desc: 'High-energy event — dress bold', color: '#ff4d6a' };
  if (score >= 2)
    return { label: 'Smart Casual', emoji: '✨', desc: 'Nice outfit recommended', color: '#ffa726' };
  return { label: 'Keep it Chill', emoji: '😎', desc: 'Casual is perfectly fine', color: '#00d4ff' };
}

export default function DressCode({ vibe, tags = [] }: Props) {
  // Find best match from tags
  let dressCode = null;
  for (const tag of tags) {
    if (DRESS_CODES[tag]) {
      dressCode = DRESS_CODES[tag];
      break;
    }
  }
  if (!dressCode) dressCode = getDefaultDressCode(vibe);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👗 Dress Code</Text>
      <View style={styles.row}>
        <View style={[styles.emojiBox, { borderColor: dressCode.color + '44' }]}>
          <Text style={styles.emoji}>{dressCode.emoji}</Text>
        </View>
        <View style={styles.info}>
          <Text style={[styles.label, { color: dressCode.color }]}>
            {dressCode.label}
          </Text>
          <Text style={styles.desc}>{dressCode.desc}</Text>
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
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  emojiBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: '#0d0d18',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 3,
  },
  desc: {
    color: '#888',
    fontSize: 13,
  },
});
