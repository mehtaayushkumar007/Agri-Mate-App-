
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import {
  translations,
  LanguageCode,
} from '../constants/translations';

interface LanguageScreenProps {
  onContinue: (language: LanguageCode) => void;
}

const LanguageScreen: React.FC<LanguageScreenProps> = ({
  onContinue,
}) => {
  const [selectedLanguage, setSelectedLanguage] =
    useState<LanguageCode>('hi-IN');

  // Update translations immediately when language changes
  const t = translations[selectedLanguage];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <Text style={styles.logo}>🌱</Text>

        <Text style={styles.appName}>Agri-Mate</Text>

        <Text style={styles.heading}>
          {t.chooseLanguage}
        </Text>

        <Text style={styles.description}>
          {t.chooseLanguageSubtitle}
        </Text>

        {/* Hindi */}
        <TouchableOpacity
          style={[
            styles.languageCard,
            selectedLanguage === 'hi-IN' &&
              styles.selectedCard,
          ]}
          onPress={() => setSelectedLanguage('hi-IN')}
        >
          <Text style={styles.languageText}>
            🇮🇳  हिन्दी (Hindi)
          </Text>

          <Text style={styles.check}>
            {selectedLanguage === 'hi-IN' ? '✓' : ''}
          </Text>
        </TouchableOpacity>

        {/* English */}
        <TouchableOpacity
          style={[
            styles.languageCard,
            selectedLanguage === 'en-IN' &&
              styles.selectedCard,
          ]}
          onPress={() => setSelectedLanguage('en-IN')}
        >
          <Text style={styles.languageText}>
            🌍  English
          </Text>

          <Text style={styles.check}>
            {selectedLanguage === 'en-IN' ? '✓' : ''}
          </Text>
        </TouchableOpacity>

        {/* Voice information */}
        <View style={styles.voiceInfo}>
          <Text style={styles.voiceText}>
            {t.languageInstruction}
          </Text>
        </View>

        {/* Continue */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => onContinue(selectedLanguage)}
        >
          <Text style={styles.continueText}>
            {t.continue} →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FAF4',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 45,
    textAlign: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#238B45',
    textAlign: 'center',
    marginBottom: 35,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#193D27',
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#718078',
    textAlign: 'center',
    marginVertical: 18,
  },
  languageCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#DDE8DE',
    borderRadius: 15,
    padding: 20,
    marginVertical: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedCard: {
    borderColor: '#238B45',
    backgroundColor: '#EFF8F0',
  },
  languageText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#193D27',
  },
  check: {
    fontSize: 22,
    color: '#238B45',
    fontWeight: 'bold',
  },
  voiceInfo: {
    backgroundColor: '#EAF5EC',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  voiceText: {
    color: '#41634A',
    textAlign: 'center',
    fontSize: 13,
  },
  continueButton: {
    backgroundColor: '#238B45',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
