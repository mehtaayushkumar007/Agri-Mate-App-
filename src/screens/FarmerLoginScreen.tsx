
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  getAuth,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from '@react-native-firebase/auth';

import {
  translations,
  LanguageCode,
} from '../constants/translations';

type TranslationProps = (typeof translations)[LanguageCode];

interface Props {
  t: TranslationProps;
  onVoiceLogin: () => void;
  onManualLogin: () => void;
  onRegister: () => void;
}

export default function FarmerLoginScreen({
  t,
  onVoiceLogin,
  onManualLogin,
  onRegister,
}: Props) {
  const [showManualLogin, setShowManualLogin] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const [confirmation, setConfirmation] =
    useState<ConfirmationResult | null>(null);

  const [loading, setLoading] = useState(false);

  const isHindi = t.greeting === 'नमस्ते किसान भाई!';

  // SEND REAL OTP USING FIREBASE
  const handleSendOtp = async () => {
    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      Alert.alert(
        isHindi ? 'गलत मोबाइल नंबर' : 'Invalid Mobile Number',
        isHindi
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    try {
      setLoading(true);

      const authInstance = getAuth();

      const result = await signInWithPhoneNumber(
        authInstance,
        `+91${mobileNumber}`
      );

      setConfirmation(result);
      setOtpSent(true);
      setOtp('');

      Alert.alert(
        isHindi ? 'OTP भेजा गया' : 'OTP Sent',
        isHindi
          ? 'आपके मोबाइल नंबर पर OTP भेज दिया गया है।'
          : 'An OTP has been sent to your mobile number.'
      );
    } catch (error: any) {
      console.log('Firebase OTP Error:', error);

      let message = isHindi
        ? 'OTP भेजने में समस्या हुई। दोबारा प्रयास करें।'
        : 'Unable to send OTP. Please try again.';

      if (error.code === 'auth/invalid-phone-number') {
        message = isHindi
          ? 'मोबाइल नंबर सही नहीं है।'
          : 'The mobile number is invalid.';
      } else if (error.code === 'auth/too-many-requests') {
        message = isHindi
          ? 'बहुत अधिक प्रयास हुए हैं। कुछ समय बाद कोशिश करें।'
          : 'Too many attempts. Please try again later.';
      } else if (error.code === 'auth/quota-exceeded') {
        message = isHindi
          ? 'SMS की सीमा पूरी हो गई है।'
          : 'SMS quota exceeded.';
      } else if (error.code === 'auth/app-not-authorized') {
        message = isHindi
          ? 'ऐप Firebase में अधिकृत नहीं है। SHA fingerprints जांचें।'
          : 'App is not authorized. Check SHA fingerprints.';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = isHindi
          ? 'Firebase में Phone Authentication enable करें।'
          : 'Enable Phone Authentication in Firebase.';
      }

      Alert.alert(
        isHindi ? 'OTP भेजने में विफल' : 'OTP Sending Failed',
        message
      );
    } finally {
      setLoading(false);
    }
  };

  // VERIFY REAL OTP USING FIREBASE
  const handleVerifyOtp = async () => {
    if (!/^\d{6}$/.test(otp)) {
      Alert.alert(
        isHindi ? 'गलत OTP' : 'Invalid OTP',
        isHindi
          ? 'कृपया 6 अंकों का OTP दर्ज करें।'
          : 'Please enter a valid 6-digit OTP.'
      );
      return;
    }

    if (!confirmation) {
      Alert.alert(
        'Error',
        isHindi
          ? 'कृपया पहले OTP प्राप्त करें।'
          : 'Please request an OTP first.'
      );
      return;
    }

    try {
      setLoading(true);

      const userCredential = await confirmation.confirm(otp);

      if (userCredential.user) {
        setConfirmation(null);
        setOtp('');
        
        Alert.alert(
          isHindi ? 'सफल लॉगिन' : 'Login Successful',
          isHindi
            ? 'Agri-Mate में आपका स्वागत है!'
            : 'Welcome to Agri-Mate!',
          [
            {
              text: 'OK',
              onPress: () => onManualLogin(),
            },
          ]
        );
      }
    } catch (error: any) {
      console.log('Firebase Verification Error:', error);

      let message = isHindi
        ? 'OTP गलत या expire हो गया है। दोबारा प्रयास करें।'
        : 'Invalid or expired OTP. Please try again.';

      if (error.code === 'auth/invalid-verification-code') {
        message = isHindi
          ? 'आपने गलत OTP दर्ज किया है।'
          : 'The OTP you entered is incorrect.';
      } else if (error.code === 'auth/session-expired') {
        message = isHindi
          ? 'OTP expire हो गया है। नया OTP प्राप्त करें।'
          : 'OTP expired. Please request a new OTP.';
      }

      Alert.alert(
        isHindi ? 'OTP सत्यापन विफल' : 'Verification Failed',
        message
      );
    } finally {
      setLoading(false);
    }
  };

  const openManualLogin = () => {
    setShowManualLogin(true);
    setOtpSent(false);
    setOtp('');
    setConfirmation(null);
  };

  const closeManualLogin = () => {
    setShowManualLogin(false);
    setOtpSent(false);
    setOtp('');
    setMobileNumber('');
    setConfirmation(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <MaterialCommunityIcons
                  name="sprout"
                  size={48}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.appName}>Agri-Mate</Text>

              <Text style={styles.tagline}>
                {isHindi
                  ? 'स्मार्ट खेती, बेहतर भविष्य'
                  : 'Smart Farming, Better Future'}
              </Text>
            </View>

            {/* GREETING */}
            <View style={styles.headingContainer}>
              <Text style={styles.greeting}>{t.greeting}</Text>
              <Text style={styles.title}>{t.loginTitle}</Text>
              <Text style={styles.subtitle}>{t.loginSubtitle}</Text>
            </View>

            {!showManualLogin ? (
              <>
                {/* VOICE LOGIN */}
                <TouchableOpacity
                  style={styles.voiceButton}
                  onPress={onVoiceLogin}
                  activeOpacity={0.85}
                >
                  <MaterialCommunityIcons
                    name="microphone"
                    size={30}
                    color="#FFFFFF"
                  />

                  <View style={styles.buttonTextContainer}>
                    <Text style={styles.voiceButtonTitle}>
                      {t.voiceLogin}
                    </Text>

                    <Text style={styles.voiceButtonSubtitle}>
                      {t.voicePrompt}
                    </Text>
                  </View>

                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={28}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>

                {/* OR DIVIDER */}
                <View style={styles.dividerContainer}>
                  <View style={styles.divider} />

                  <Text style={styles.orText}>
                    {isHindi ? 'या' : 'OR'}
                  </Text>

                  <View style={styles.divider} />
                </View>

                {/* MANUAL LOGIN */}
                <TouchableOpacity
                  style={styles.manualButton}
                  onPress={openManualLogin}
                  activeOpacity={0.85}
                >
                  <MaterialCommunityIcons
                    name="cellphone"
                    size={25}
                    color="#237A3B"
                  />

                  <Text style={styles.manualButtonText}>
                    {t.manualLogin}
                  </Text>

                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={25}
                    color="#237A3B"
                  />
                </TouchableOpacity>

                {/* REGISTRATION */}
                <View style={styles.registerContainer}>
                  <Text style={styles.registerQuestion}>
                    {isHindi
                      ? 'नए किसान हैं?'
                      : 'Are you a new farmer?'}
                  </Text>

                  <TouchableOpacity onPress={onRegister}>
                    <Text style={styles.registerLink}>
                      {t.register}
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                {/* MANUAL LOGIN FORM */}
                <View style={styles.formCard}>
                  <View style={styles.formHeading}>
                    <MaterialCommunityIcons
                      name="cellphone-lock"
                      size={32}
                      color="#237A3B"
                    />

                    <Text style={styles.formTitle}>
                      {isHindi
                        ? 'मोबाइल से लॉगिन'
                        : 'Mobile Login'}
                    </Text>
                  </View>

                  {/* MOBILE NUMBER */}
                  <Text style={styles.inputLabel}>
                    {t.mobileNumber}
                  </Text>

                  <View style={styles.inputContainer}>
                    <Text style={styles.countryCode}>+91</Text>

                    <TextInput
                      style={styles.input}
                      placeholder={
                        isHindi
                          ? '10 अंकों का मोबाइल नंबर'
                          : 'Enter mobile number'
                      }
                      placeholderTextColor="#999999"
                      keyboardType="number-pad"
                      maxLength={10}
                      value={mobileNumber}
                      editable={!otpSent && !loading}
                      onChangeText={(value) =>
                        setMobileNumber(
                          value.replace(/[^0-9]/g, '')
                        )
                      }
                    />

                    <MaterialCommunityIcons
                      name="phone"
                      size={22}
                      color="#777777"
                    />
                  </View>

                  {!otpSent ? (
                    /* SEND OTP */
                    <TouchableOpacity
                      style={[
                        styles.primaryButton,
                        loading && styles.disabledButton,
                      ]}
                      onPress={handleSendOtp}
                      disabled={loading}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.primaryButtonText}>
                        {loading
                          ? (isHindi
                              ? 'कृपया प्रतीक्षा करें...'
                              : 'Sending OTP...')
                          : (isHindi
                              ? 'OTP भेजें'
                              : 'Send OTP')}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <>
                      {/* OTP INPUT */}
                      <Text style={styles.inputLabel}>
                        {isHindi
                          ? 'OTP दर्ज करें'
                          : 'Enter OTP'}
                      </Text>

                      <TextInput
                        style={styles.otpInput}
                        placeholder="000000"
                        placeholderTextColor="#999999"
                        keyboardType="number-pad"
                        maxLength={6}
                        value={otp}
                        editable={!loading}
                        onChangeText={(value) =>
                          setOtp(value.replace(/[^0-9]/g, ''))
                        }
                      />

                      {/* VERIFY OTP */}
                      <TouchableOpacity
                        style={[
                          styles.primaryButton,
                          loading && styles.disabledButton,
                        ]}
                        onPress={handleVerifyOtp}
                        disabled={loading}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.primaryButtonText}>
                          {loading
                            ? (isHindi
                                ? 'सत्यापन हो रहा है...'
                                : 'Verifying...')
                            : (isHindi
                                ? 'OTP सत्यापित करें'
                                : 'Verify OTP')}
                        </Text>
                      </TouchableOpacity>

                      {/* RESEND OTP */}
                      <TouchableOpacity
                        style={styles.resendButton}
                        onPress={() => {
                          setOtp('');
                          setConfirmation(null);
                          setOtpSent(false);
                        }}
                        disabled={loading}
                      >
                        <Text style={styles.resendButtonText}>
                          {isHindi
                            ? 'दूसरा नंबर इस्तेमाल करें / फिर से प्रयास करें'
                            : 'Change number / Try again'}
                        </Text>
                      </TouchableOpacity>
                    </>
                  )}

                  {/* BACK BUTTON */}
                  <TouchableOpacity
                    style={styles.backButton}
                    onPress={closeManualLogin}
                    disabled={loading}
                  >
                    <MaterialCommunityIcons
                      name="arrow-left"
                      size={20}
                      color="#237A3B"
                    />

                    <Text style={styles.backButtonText}>
                      {isHindi
                        ? 'वापस जाएँ'
                        : 'Back to Login'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {/* FOOTER */}
            <Text style={styles.footer}>
              {t.footer}
            </Text>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8F2',
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 25,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logoCircle: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#237A3B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  appName: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#237A3B',
  },

  tagline: {
    fontSize: 14,
    color: '#777777',
    marginTop: 4,
  },

  headingContainer: {
    marginBottom: 28,
  },

  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263D2B',
    marginBottom: 8,
  },

  title: {
    fontSize: 19,
    fontWeight: '600',
    color: '#333333',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
  },

  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#237A3B',
    padding: 18,
    borderRadius: 16,
    minHeight: 88,
  },

  buttonTextContainer: {
    flex: 1,
    marginLeft: 15,
  },

  voiceButtonTitle: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  voiceButtonSubtitle: {
    fontSize: 12,
    color: '#E5F3E7',
    marginTop: 5,
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#D8DED6',
  },

  orText: {
    color: '#888888',
    marginHorizontal: 15,
    fontWeight: '600',
  },

  manualButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE7DA',
    padding: 18,
    borderRadius: 16,
  },

  manualButtonText: {
    flex: 1,
    marginLeft: 12,
    color: '#237A3B',
    fontSize: 15,
    fontWeight: 'bold',
  },

  registerContainer: {
    alignItems: 'center',
    marginTop: 30,
  },

  registerQuestion: {
    color: '#777777',
    fontSize: 14,
    marginBottom: 8,
  },

  registerLink: {
    color: '#237A3B',
    fontSize: 15,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E1E9DE',
  },

  formHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    gap: 12,
  },

  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263D2B',
  },

  inputLabel: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 9,
    marginTop: 10,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D5DED3',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 55,
  },

  countryCode: {
    color: '#333333',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#222222',
  },

  otpInput: {
    height: 55,
    borderWidth: 1,
    borderColor: '#D5DED3',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 20,
    letterSpacing: 8,
    color: '#222222',
    textAlign: 'center',
  },

  primaryButton: {
    backgroundColor: '#237A3B',
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  disabledButton: {
    opacity: 0.6,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resendButton: {
    alignItems: 'center',
    marginTop: 15,
  },

  resendButtonText: {
    color: '#237A3B',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    gap: 8,
  },

  backButtonText: {
    color: '#237A3B',
    fontSize: 14,
    fontWeight: '600',
  },

  footer: {
    textAlign: 'center',
    color: '#7A8878',
    fontSize: 12,
    marginTop: 35,
  },
});
