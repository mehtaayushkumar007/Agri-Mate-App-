
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from '@react-native-firebase/auth';
import FarmerHomeScreen from './src/screens/FarmerHomeScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import FarmerLoginScreen from './src/screens/FarmerLoginScreen';
import ManualLoginScreen from './src/screens/ManualLoginScreen';
import OtpScreen from './src/screens/OtpScreen';
import DashboardScreen from './src/screens/DashboardScreen';

import {
  translations,
  LanguageCode,
} from './src/constants/translations';

import {
  sendPhoneOtp,
  verifyPhoneOtp,
} from './src/services/firebaseAuth';

type Screen =
  | 'welcome'
  | 'language'
  | 'login'
  | 'manual-login'
  | 'otp'
  | 'dashboard';

type Confirmation = Awaited<
  ReturnType<typeof sendPhoneOtp>
>;

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>('welcome');

  const [language, setLanguage] =
    useState<LanguageCode>('hi-IN');

  const [mobileNumber, setMobileNumber] =
    useState('');

  const [confirmation, setConfirmation] =
    useState<Confirmation | null>(null);

  const [authReady, setAuthReady] = useState(false);

  const initialAuthCheck = useRef(true);

  const t = translations[language];

  // STEP 1: DEBUG CURRENT SCREEN
  useEffect(() => {
    console.log('================================');
    console.log('CURRENT SCREEN CHANGED:', currentScreen);
    console.log('================================');
  }, [currentScreen]);

  // STEP 2: FIREBASE AUTH STATE LISTENER
  useEffect(() => {
    console.log('Firebase Auth Listener Started');

    const unsubscribe = onAuthStateChanged(
      getAuth(),
      (user) => {
        console.log(
          'Firebase Auth State:',
          user ? user.phoneNumber : 'NOT LOGGED IN'
        );

        if (initialAuthCheck.current) {
          initialAuthCheck.current = false;

          if (user) {
            console.log('Existing session found');
            setCurrentScreen('dashboard');
          } else {
            console.log('No existing session found');
            setCurrentScreen('welcome');
          }

          setAuthReady(true);
        }
      }
    );

    return unsubscribe;
  }, []);

  // STEP 3: SEND OTP
  const handleSendOtp = async (number: string) => {
    try {
      console.log('[OTP] Sending OTP');

      setMobileNumber(number);

      const result = await sendPhoneOtp(number);

      setConfirmation(result);

      console.log('[OTP] OTP sent successfully');

      setCurrentScreen('otp');

      Alert.alert(
        language === 'hi-IN' ? 'OTP भेज दिया गया' : 'OTP Sent',
        language === 'hi-IN'
          ? 'कृपया अपने मोबाइल पर आया OTP दर्ज करें।'
          : 'Please enter the OTP sent to your mobile.'
      );
    } catch (error) {
      console.error('[OTP] Send error:', error);

      Alert.alert(
        language === 'hi-IN' ? 'OTP विफल' : 'OTP Failed',
        error instanceof Error
          ? error.message
          : 'Unable to send OTP. Please try again.'
      );
    }
  };

  // STEP 4: VERIFY OTP
  const handleVerifyOtp = async (otp: string) => {
    if (!confirmation) {
      Alert.alert('Error', 'Please request OTP first.');
      return;
    }

    try {
      console.log('[OTP] Verification started');

      const user = await verifyPhoneOtp(confirmation, otp);

      if (!user) {
        throw new Error('Firebase user was not returned.');
      }

      console.log('[OTP] Verification successful');
      console.log('[AUTH] User UID:', user.uid);
      console.log('[AUTH] Phone:', user.phoneNumber);

      setConfirmation(null);

      console.log('[NAV] Navigating to dashboard');

      setCurrentScreen('dashboard');

    } catch (error) {
      console.error('[OTP] Verification error:', error);

      Alert.alert(
        language === 'hi-IN'
          ? 'OTP सत्यापन विफल'
          : 'OTP Verification Failed',
        error instanceof Error
          ? error.message
          : 'Invalid OTP. Please try again.'
      );

      throw error;
    }
  };

  // STEP 5: RESEND OTP
  const handleResendOtp = async () => {
    try {
      console.log('[OTP] Resending OTP');

      const result = await sendPhoneOtp(mobileNumber);

      setConfirmation(result);

      Alert.alert(
        'OTP',
        language === 'hi-IN'
          ? 'नया OTP भेज दिया गया है।'
          : 'A new OTP has been sent.'
      );
    } catch (error) {
      console.error('[OTP] Resend error:', error);

      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'Unable to resend OTP.'
      );

      throw error;
    }
  };

  // STEP 6: LOGOUT
  const handleLogout = async () => {
    console.log('[LOGOUT] Logout button pressed');

    try {
      await signOut(getAuth());

      console.log('[LOGOUT] Firebase sign out successful');

      setConfirmation(null);
      setMobileNumber('');

      setCurrentScreen('login');

      Alert.alert(
        language === 'hi-IN'
          ? 'लॉगआउट सफल'
          : 'Logout Successful',
        language === 'hi-IN'
          ? 'आप सफलतापूर्वक लॉगआउट हो गए हैं।'
          : 'You have successfully logged out.'
      );
    } catch (error) {
      console.error('[LOGOUT] Error:', error);

      Alert.alert(
        'Logout Failed',
        error instanceof Error
          ? error.message
          : 'Unable to logout. Please try again.'
      );
    }
  };

  // STEP 7: WAIT FOR INITIAL AUTH CHECK
  if (!authReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  // STEP 8: SCREEN RENDERING
  return (
    <View style={styles.container}>

      {currentScreen === 'welcome' && (
        <WelcomeScreen
          t={t}
          onContinue={() => {
            console.log('[NAV] Welcome -> Language');
            setCurrentScreen('language');
          }}
        />
      )}

      {currentScreen === 'language' && (
        <LanguageScreen
          onContinue={(selectedLanguage) => {
            setLanguage(selectedLanguage);

            console.log('[NAV] Language -> Login');

            setCurrentScreen('login');
          }}
        />
      )}

      {currentScreen === 'login' && (
        <FarmerLoginScreen
          t={t}
          onVoiceLogin={() => {
            Alert.alert(
              t.voiceLogin,
              language === 'hi-IN'
                ? 'वॉइस लॉगिन जल्द उपलब्ध होगा।'
                : 'Voice login will be available soon.'
            );
          }}
          onManualLogin={() => {
            console.log('[NAV] Login -> Manual Login');
            setCurrentScreen('manual-login');
          }}
          onRegister={() => {
            Alert.alert(
              t.register,
              language === 'hi-IN'
                ? 'किसान पंजीकरण जल्द उपलब्ध होगा।'
                : 'Farmer registration will be available soon.'
            );
          }}
        />
      )}

      {currentScreen === 'manual-login' && (
        <ManualLoginScreen
          t={t}
          onBack={() => {
            console.log('[NAV] Manual Login -> Login');
            setCurrentScreen('login');
          }}
          onContinue={(number) => {
            console.log('[NAV] Manual Login -> OTP');
            void handleSendOtp(number);
          }}
        />
      )}

      {currentScreen === 'otp' && (
        <OtpScreen
          t={t}
          mobileNumber={mobileNumber}
          onBack={() => {
            console.log('[NAV] OTP -> Manual Login');
            setCurrentScreen('manual-login');
          }}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
        />
      )}

     {currentScreen === 'dashboard' && (
  <FarmerHomeScreen
    language={language}
    farmerName="Farmer"
    onLogout={handleLogout}
  />
)}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F8F2',
  },
});
