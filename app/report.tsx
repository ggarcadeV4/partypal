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
import { useRouter, useLocalSearchParams } from 'expo-router';

const REPORT_REASONS = [
  { id: 'fake', label: 'Fake or inaccurate', emoji: '🚫' },
  { id: 'cancelled', label: 'Event was cancelled', emoji: '❌' },
  { id: 'dangerous', label: 'Safety concern', emoji: '⚠️' },
  { id: 'wrong_location', label: 'Wrong location', emoji: '📍' },
  { id: 'spam', label: 'Spam or scam', emoji: '🗑️' },
  { id: 'inappropriate', label: 'Inappropriate content', emoji: '🔞' },
  { id: 'other', label: 'Other', emoji: '💬' },
];

export default function ReportScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selected, setSelected] = useState<string | null>(null);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selected) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.successScreen}>
          <Text style={styles.successEmoji}>✅</Text>
          <Text style={styles.successTitle}>Report Submitted</Text>
          <Text style={styles.successSub}>
            Thanks for helping keep Party Pal safe and accurate.{'\n'}
            We'll review your report within 24 hours.
          </Text>
          <Pressable
            style={styles.doneBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.doneBtnText}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Report Event</Text>
        <Text style={styles.subtitle}>
          Help us keep Party Pal accurate and safe for everyone.
        </Text>

        <Text style={styles.sectionLabel}>What's wrong with this event?</Text>

        {REPORT_REASONS.map((reason) => (
          <Pressable
            key={reason.id}
            style={[
              styles.reasonRow,
              selected === reason.id && styles.reasonRowSelected,
            ]}
            onPress={() => setSelected(reason.id)}
          >
            <Text style={styles.reasonEmoji}>{reason.emoji}</Text>
            <Text
              style={[
                styles.reasonLabel,
                selected === reason.id && styles.reasonLabelSelected,
              ]}
            >
              {reason.label}
            </Text>
            <View
              style={[
                styles.radioOuter,
                selected === reason.id && styles.radioOuterSelected,
              ]}
            >
              {selected === reason.id && (
                <View style={styles.radioInner} />
              )}
            </View>
          </Pressable>
        ))}

        <Text style={styles.sectionLabel}>Additional details (optional)</Text>
        <TextInput
          style={styles.detailsInput}
          placeholder="Describe the issue..."
          placeholderTextColor="#444"
          value={details}
          onChangeText={setDetails}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Pressable
          style={[
            styles.submitBtn,
            !selected && styles.submitBtnDisabled,
          ]}
          onPress={handleSubmit}
          disabled={!selected}
        >
          <Text style={styles.submitBtnText}>Submit Report</Text>
        </Pressable>

        <Text style={styles.disclaimer}>
          Reports are anonymous and reviewed by our team.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' },
  content: { padding: 20, paddingTop: 50, paddingBottom: 80 },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#14141f',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1f1f33',
    marginBottom: 24,
  },
  backBtnText: { color: '#00d4ff', fontSize: 14, fontWeight: '600' },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 28,
  },
  sectionLabel: {
    color: '#888',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginTop: 8,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#14141f',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1f1f33',
    gap: 12,
  },
  reasonRowSelected: {
    borderColor: '#ff4d6a66',
    backgroundColor: '#ff4d6a11',
  },
  reasonEmoji: { fontSize: 20, width: 28, textAlign: 'center' },
  reasonLabel: { flex: 1, color: '#bbb', fontSize: 15, fontWeight: '500' },
  reasonLabelSelected: { color: '#fff', fontWeight: '600' },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: { borderColor: '#ff4d6a' },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ff4d6a',
  },
  detailsInput: {
    backgroundColor: '#14141f',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f33',
    padding: 14,
    color: '#fff',
    fontSize: 14,
    marginBottom: 20,
    minHeight: 100,
  },
  submitBtn: {
    backgroundColor: '#ff4d6a',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitBtnDisabled: { backgroundColor: '#2a1a1f', opacity: 0.5 },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  disclaimer: { color: '#444', fontSize: 12, textAlign: 'center' },
  // Success
  successScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  successEmoji: { fontSize: 64, marginBottom: 20 },
  successTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 12,
  },
  successSub: {
    color: '#888',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  doneBtn: {
    backgroundColor: '#00d4ff',
    borderRadius: 14,
    paddingHorizontal: 48,
    paddingVertical: 16,
  },
  doneBtnText: { color: '#000', fontSize: 16, fontWeight: '800' },
});
