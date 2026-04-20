import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../src/store/authStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupSuccess, setSignupSuccess] = useState(false);

  const { signIn, signUp, loading } = useAuthStore();

  const validateEdu = (e: string): boolean => {
    return e.trim().toLowerCase().endsWith('.edu');
  };

  const handleSubmit = async () => {
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (!validateEdu(email)) {
      setError('Only .edu email addresses are allowed. 🎓');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (isSignUp) {
      const { error: authError } = await signUp(email.trim(), password);
      if (authError) {
        setError(authError);
      } else {
        setSignupSuccess(true);
      }
    } else {
      const { error: authError } = await signIn(email.trim(), password);
      if (authError) {
        setError(authError);
      }
    }
  };

  // Email confirmation screen after successful signup
  if (signupSuccess) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.confirmationCard}>
          <Text style={styles.confirmEmoji}>📬</Text>
          <Text style={styles.confirmTitle}>Check Your Email!</Text>
          <Text style={styles.confirmSubtitle}>
            We sent a confirmation link to
          </Text>
          <Text style={styles.confirmEmail}>{email}</Text>
          <Text style={styles.confirmBody}>
            Click the link in the email to verify your account, then come back here to log in.
          </Text>

          <View style={styles.confirmSteps}>
            <View style={styles.confirmStep}>
              <Text style={styles.stepNumber}>1</Text>
              <Text style={styles.stepText}>Open your university email</Text>
            </View>
            <View style={styles.confirmStep}>
              <Text style={styles.stepNumber}>2</Text>
              <Text style={styles.stepText}>Click the confirmation link</Text>
            </View>
            <View style={styles.confirmStep}>
              <Text style={styles.stepNumber}>3</Text>
              <Text style={styles.stepText}>Come back and log in 🎉</Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            onPress={() => {
              setSignupSuccess(false);
              setIsSignUp(false);
              setPassword('');
              setError(null);
            }}
          >
            <Text style={styles.primaryButtonText}>Back to Login</Text>
          </Pressable>

          <Text style={styles.spamNote}>
            💡 Didn't get the email? Check your spam folder.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />

      {/* Logo Area */}
      <View style={styles.logoArea}>
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.appName}>PARTY PAL</Text>
        <Text style={styles.tagline}>Find the vibe. Join the night.</Text>
      </View>

      {/* Form */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="your.name@university.edu"
          placeholderTextColor="#555"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#555"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.primaryButtonPressed,
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>
              {isSignUp ? 'Sign Up with .edu' : 'Log In'}
            </Text>
          )}
        </Pressable>

        <Pressable
          style={styles.switchButton}
          onPress={() => {
            setIsSignUp(!isSignUp);
            setError(null);
          }}
        >
          <Text style={styles.switchText}>
            {isSignUp
              ? 'Already have an account? Log In'
              : "Don't have an account? Sign Up"}
          </Text>
        </Pressable>

        <View style={styles.eduNotice}>
          <Text style={styles.eduNoticeText}>
            🎓 A valid .edu email is required to keep our community safe.
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    justifyContent: 'center',
    padding: 24,
  },
  logoArea: {
    alignItems: 'center',
    marginBottom: 35,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 10,
  },
  appName: {
    fontSize: 32,
    fontWeight: '900',
    color: '#00d4ff',
    letterSpacing: 6,
  },
  tagline: {
    fontSize: 14,
    color: '#777',
    marginTop: 6,
    fontStyle: 'italic',
  },
  formCard: {
    backgroundColor: '#14141f',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  formTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#fff',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2a2a44',
  },
  errorBox: {
    backgroundColor: '#331a1a',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ff4d6a44',
  },
  errorText: {
    color: '#ff6b7a',
    fontSize: 13,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#00d4ff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '800',
  },
  switchButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  switchText: {
    color: '#00d4ff',
    fontSize: 13,
  },
  eduNotice: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#1f1f33',
  },
  eduNoticeText: {
    color: '#555',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  // Confirmation screen
  confirmationCard: {
    backgroundColor: '#14141f',
    borderRadius: 20,
    padding: 30,
    borderWidth: 1,
    borderColor: '#1f1f33',
    alignItems: 'center',
  },
  confirmEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  confirmTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  confirmSubtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  confirmEmail: {
    fontSize: 16,
    color: '#00d4ff',
    fontWeight: '700',
    marginBottom: 16,
  },
  confirmBody: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  confirmSteps: {
    width: '100%',
    marginBottom: 24,
  },
  confirmStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f33',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#00d4ff22',
    color: '#00d4ff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 28,
  },
  stepText: {
    color: '#ccc',
    fontSize: 14,
  },
  spamNote: {
    color: '#555',
    fontSize: 12,
    marginTop: 16,
    textAlign: 'center',
  },
});
