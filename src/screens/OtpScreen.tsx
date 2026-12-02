
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  translations,
  LanguageCode,
} from '../constants/translations';

type Props = {
  mobileNumber: string;
  onBack: () => void;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  t: (typeof translations)[LanguageCode];
};

export default function OtpScreen({
  mobileNumber,
  onBack,
  onVerify,
  onResend,
  t,
}: Props) {
  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(30);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const isHindi = t === translations['hi-IN'];

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  // Verify OTP
  const handleVerify = async () => {
    if (otp.length !== 6) {
      Alert.alert(t.invalidOtpTitle, t.invalidOtpMessage);
      return;
    }

    if (isVerifying) return;

    try {
      setIsVerifying(true);
      await onVerify(otp);
    } catch (error) {
      // Error is displayed by App.tsx.
      console.log('OTP verification failed');
    } finally {
      setIsVerifying(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (isResending) return;

    try {
      setIsResending(true);

      await onResend();

      setOtp('');
      setSeconds(30);
    } catch (error) {
      console.log('OTP resend failed');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            disabled={isVerifying}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={27}
              color="#183B22"
            />
          </Pressable>

          <View style={styles.brand}>
            <MaterialCommunityIcons
              name="sprout"
              size={35}
              color="#218838"
            />

            <Text style={styles.logo}>Agri-Mate</Text>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.content}>

          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="shield-check"
              size={55}
              color="#218838"
            />
          </View>

          <Text style={styles.title}>
            {t.otpTitle}
          </Text>

          <Text style={styles.description}>
            {t.otpDescription}
          </Text>

          <Text style={styles.mobile}>
            +91 {mobileNumber}
          </Text>

          <Text style={styles.label}>
            {t.enterOtp}
          </Text>

          {/* OTP Input */}
          <TextInput
            style={styles.otpInput}
            value={otp}
            onChangeText={(value) =>
              setOtp(
                value.replace(/[^0-9]/g, '').slice(0, 6)
              )
            }
            keyboardType="number-pad"
            maxLength={6}
            placeholder="• • • • • •"
            placeholderTextColor="#AAB5AA"
            textAlign="center"
            editable={!isVerifying}
          />

          {/* Resend OTP */}
          <View style={styles.resendContainer}>
            {seconds > 0 ? (
              <Text style={styles.timer}>
                {t.resendIn} 00:{String(seconds).padStart(2, '0')}
              </Text>
            ) : (
              <Pressable
                onPress={handleResend}
                disabled={isResending || isVerifying}
              >
                <Text style={styles.resendText}>
                  {isResending
                    ? (isHindi ? 'भेज रहे हैं...' : 'Sending...')
                    : t.resendOtp}
                </Text>
              </Pressable>
            )}
          </View>

          {/* Verify Button */}
          <Pressable
            onPress={handleVerify}
            disabled={isVerifying || isResending}
            style={[
              styles.button,
              (isVerifying || isResending) && styles.disabledButton,
            ]}
          >
            {isVerifying ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>
                  {t.verifyOtp}
                </Text>

                <MaterialCommunityIcons
                  name="arrow-right"
                  size={22}
                  color="#FFFFFF"
                />
              </>
            )}
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Your security is our priority ❤️
        </Text>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FAF3',
    paddingHorizontal: 24,
  },

  keyboard: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },

  brand: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    pointerEvents: 'none',
  },

  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#218838',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
  },

  iconContainer: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: '#E0F2E2',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#183B22',
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    color: '#718071',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 23,
  },

  mobile: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: '#218838',
    marginTop: 12,
    marginBottom: 35,
  },

  label: {
    fontSize: 16,
    color: '#183B22',
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },

  otpInput: {
    height: 65,
    borderWidth: 1.5,
    borderColor: '#218838',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    fontSize: 27,
    fontWeight: 'bold',
    letterSpacing: 12,
    color: '#183B22',
  },

  resendContainer: {
    alignItems: 'center',
    marginTop: 22,
  },

  timer: {
    color: '#718071',
    fontSize: 14,
  },

  resendText: {
    color: '#218838',
    fontSize: 15,
    fontWeight: 'bold',
  },

  button: {
    height: 58,
    backgroundColor: '#218838',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 35,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#899589',
    fontSize: 12,
    marginBottom: 20,
  },
});
