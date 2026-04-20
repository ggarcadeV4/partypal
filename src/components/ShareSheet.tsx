import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  Share,
  Platform,
} from 'react-native';
import { ApiEvent } from '../services/eventApi';

interface ShareSheetProps {
  event: ApiEvent;
  visible: boolean;
  onClose: () => void;
}

export default function ShareSheet({ event, visible, onClose }: ShareSheetProps) {
  const [copied, setCopied] = useState(false);
  const [inviteCode, setInviteCode] = useState<string | null>(null);

  const shareUrl = `https://partypal.app/event/${event.id}`;
  const shareMessage = `🎉 ${event.title}\n📍 ${event.location}\n🔥 Vibe: ${event.vibe}\n\nCheck it out on Party Pal!\n${shareUrl}`;

  const generateInviteCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setInviteCode(code);
  };

  const handleCopyLink = async () => {
    try {
      if (Platform.OS === 'web') {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Copy failed:', err);
    }
  };

  const handleNativeShare = async () => {
    try {
      await Share.share({
        message: shareMessage,
        title: event.title,
      });
    } catch (err) {
      console.warn('Share failed:', err);
    }
  };

  const handleCopyInviteCode = async () => {
    if (!inviteCode) return;
    try {
      if (Platform.OS === 'web') {
        await navigator.clipboard.writeText(inviteCode);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Copy failed:', err);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          {/* Handle bar */}
          <View style={styles.handleBar} />

          <Text style={styles.sheetTitle}>Share Event</Text>
          <Text style={styles.eventName}>{event.title}</Text>
          <Text style={styles.eventLoc}>📍 {event.location}</Text>

          {/* Share options */}
          <View style={styles.optionsGrid}>
            <Pressable
              style={({ pressed }) => [styles.optionCard, pressed && { opacity: 0.7 }]}
              onPress={handleCopyLink}
            >
              <Text style={styles.optionEmoji}>{copied ? '✅' : '🔗'}</Text>
              <Text style={styles.optionLabel}>
                {copied ? 'Copied!' : 'Copy Link'}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.optionCard, pressed && { opacity: 0.7 }]}
              onPress={handleNativeShare}
            >
              <Text style={styles.optionEmoji}>📤</Text>
              <Text style={styles.optionLabel}>Share</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.optionCard, pressed && { opacity: 0.7 }]}
              onPress={() => {
                const smsBody = encodeURIComponent(shareMessage);
                if (Platform.OS === 'web') {
                  window.open(`sms:?body=${smsBody}`, '_blank');
                }
              }}
            >
              <Text style={styles.optionEmoji}>💬</Text>
              <Text style={styles.optionLabel}>Text</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.optionCard, pressed && { opacity: 0.7 }]}
              onPress={generateInviteCode}
            >
              <Text style={styles.optionEmoji}>🎟️</Text>
              <Text style={styles.optionLabel}>Invite Code</Text>
            </Pressable>
          </View>

          {/* Invite code section */}
          {inviteCode && (
            <View style={styles.inviteCodeSection}>
              <Text style={styles.inviteLabel}>Your Invite Code</Text>
              <View style={styles.inviteCodeBox}>
                <Text style={styles.inviteCodeText}>{inviteCode}</Text>
              </View>
              <Pressable
                style={({ pressed }) => [
                  styles.copyCodeBtn,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={handleCopyInviteCode}
              >
                <Text style={styles.copyCodeBtnText}>
                  {copied ? '✅ Copied!' : '📋 Copy Code'}
                </Text>
              </Pressable>
              <Text style={styles.inviteNote}>
                Share this code with friends. They can enter it on the app to find this event directly.
              </Text>
            </View>
          )}

          {/* Close */}
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Done</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#14141f',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    borderWidth: 1,
    borderColor: '#1f1f33',
    borderBottomWidth: 0,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  eventName: {
    fontSize: 15,
    color: '#ccc',
    fontWeight: '600',
    marginBottom: 4,
  },
  eventLoc: {
    fontSize: 13,
    color: '#777',
    marginBottom: 24,
  },
  // Options grid
  optionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  optionCard: {
    backgroundColor: '#0d0d18',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  optionEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  optionLabel: {
    fontSize: 11,
    color: '#aaa',
    fontWeight: '600',
  },
  // Invite code
  inviteCodeSection: {
    backgroundColor: '#0d0d18',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#00d4ff33',
  },
  inviteLabel: {
    fontSize: 13,
    color: '#888',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inviteCodeBox: {
    backgroundColor: '#00d4ff11',
    borderRadius: 12,
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#00d4ff44',
    marginBottom: 12,
  },
  inviteCodeText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#00d4ff',
    letterSpacing: 6,
  },
  copyCodeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#00d4ff22',
    marginBottom: 10,
  },
  copyCodeBtnText: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: '600',
  },
  inviteNote: {
    color: '#555',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
  // Close
  closeBtn: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  closeBtnText: {
    color: '#888',
    fontSize: 15,
    fontWeight: '600',
  },
});
