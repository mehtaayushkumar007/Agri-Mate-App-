
import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

import DashboardScreen from './DashboardScreen';
import VoiceAssistantScreen from './VoiceAssistantScreen';
import { LanguageCode } from '../constants/translations';

type Props = {
  language: LanguageCode;
  farmerName?: string;
  onLogout: () => void;
};

export default function FarmerHomeScreen({
  language,
  farmerName = 'Farmer',
  onLogout,
}: Props) {
  const [showAssistant, setShowAssistant] = useState(true);

  if (showAssistant) {
    return (
      <VoiceAssistantScreen
        farmerName={farmerName}
        onLogout={onLogout}
        onOpenDashboard={() => setShowAssistant(false)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <DashboardScreen
        language={language}
        farmerName={farmerName}
        onLogout={onLogout}
      />

      <TouchableOpacity
        style={styles.voiceButton}
        onPress={() => setShowAssistant(true)}
      >
        <Text style={styles.voiceButtonText}>🎤  Open Voice Assistant</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  voiceButton: {
    position: 'absolute',
    bottom: 18,
    alignSelf: 'center',
    backgroundColor: '#176B38',
    paddingHorizontal: 22,
    paddingVertical: 15,
    borderRadius: 30,
    elevation: 6,
  },
  voiceButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
