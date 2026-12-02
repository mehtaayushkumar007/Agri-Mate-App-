
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { translations, LanguageCode } from '../constants/translations';

type Props = {
  onBack: () => void;
  onContinue: (mobileNumber: string) => void;
  t: (typeof translations)[LanguageCode];
};

export default function ManualLoginScreen({
  onBack,
  onContinue,
  t,
}: Props) {
  const [mobileNumber, setMobileNumber] = useState('');

  const handleContinue = () => {
    const cleanedNumber = mobileNumber.replace(/\D/g, '');

    if (!/^[6-9]\d{9}$/.test(cleanedNumber)) {
      Alert.alert(
        t.invalidNumberTitle,
        t.invalidNumberMessage
      );
      return;
    }

    onContinue(cleanedNumber);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
       style='dark'
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            style={styles.backButton}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={25}
              color="#245C35"
            />
          </Pressable>

          <Text style={styles.brandName}>Agri-Mate</Text>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="cellphone-check"
              size={65}
              color="#2E7D32"
            />
          </View>

          <Text style={styles.title}>
            {t.manualTitle}
          </Text>

          <Text style={styles.description}>
            {t.manualDescription}
          </Text>

          {/* Mobile Number Input */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>
              {t.mobileLabel}
            </Text>

            <View style={styles.inputContainer}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>🇮🇳 +91</Text>
              </View>

              <View style={styles.inputDivider} />

              <TextInput
                style={styles.input}
                value={mobileNumber}
                onChangeText={(value) =>
                  setMobileNumber(
                    value.replace(/\D/g, '').slice(0, 10)
                  )
                }
                placeholder={t.mobilePlaceholder}
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                returnKeyType="done"
                onSubmitEditing={handleContinue}
              />
            </View>

            <Text style={styles.helperText}>
              {t.mobileHelper}
            </Text>
          </View>

          {/* Continue Button */}
          <Pressable
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>
              {t.sendOtp}
            </Text>

            <MaterialCommunityIcons
              name="arrow-right"
              size={22}
              color="#FFFFFF"
            />
          </Pressable>

          {/* Privacy Message */}
          <View style={styles.privacyContainer}>
            <MaterialCommunityIcons
              name="shield-check"
              size={20}
              color="#2E7D32"
            />

            <Text style={styles.privacyText}>
              {t.privacyMessage}
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <MaterialCommunityIcons
            name="sprout"
            size={20}
            color="#2E7D32"
          />
          <Text style={styles.footerText}>
            Smart Farming, Better Future
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7FAF5',
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
  },

  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#E7F2E6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandName: {
    marginLeft: 15,
    fontSize: 21,
    fontWeight: '800',
    color: '#245C35',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
  },

  iconContainer: {
    width: 110,
    height: 110,
    borderRadius: 30,
    backgroundColor: '#E5F3E5',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 28,
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#1F3D2A',
    textAlign: 'center',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: '#68766B',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 38,
  },

  inputSection: {
    marginBottom: 25,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#263D2C',
    marginBottom: 12,
  },

  inputContainer: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#C9DCC9',
    borderRadius: 15,
    paddingHorizontal: 14,
  },

  countryCode: {
    paddingRight: 12,
  },

  countryCodeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263D2C',
  },

  inputDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#D5DED5',
  },

  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 13,
    fontSize: 17,
    color: '#263D2C',
    letterSpacing: 1,
  },

  helperText: {
    fontSize: 12,
    color: '#849187',
    marginTop: 9,
  },

  continueButton: {
    height: 58,
    backgroundColor: '#2E7D32',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 3,
  },

  buttonPressed: {
    opacity: 0.85,
  },

  continueButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  privacyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    gap: 8,
  },

  privacyText: {
    fontSize: 12,
    color: '#68766B',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    gap: 7,
  },

  footerText: {
    fontSize: 12,
    color: '#819083',
  },
});
