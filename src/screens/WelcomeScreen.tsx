
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { translations, LanguageCode } from '../constants/translations';

type Props = {
  onContinue: () => void;
  t: (typeof translations)[LanguageCode];
};

export default function WelcomeScreen({
  onContinue,
  t,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        style='dark'
      />

      {/* App Logo */}
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="sprout"
          size={48}
          color="#218838"
        />

        <Text style={styles.logo}>Agri-Mate</Text>

        <Text style={styles.tagline}>
          Your Smart Farming Assistant
        </Text>
      </View>

      {/* Illustration */}
      <View style={styles.illustration}>
        <View style={styles.iconBackground}>
          <MaterialCommunityIcons
            name="tractor"
            size={105}
            color="#218838"
          />
        </View>

        <MaterialCommunityIcons
          name="sprout"
          size={65}
          color="#68A942"
        />

        <Text style={styles.illustrationText}>
          Smart Farming, Better Future
        </Text>
      </View>

      {/* Welcome Content */}
      <View style={styles.bottom}>
        <Text style={styles.title}>
          {t.welcomeTitle}
        </Text>

        <Text style={styles.description}>
          {t.welcomeDescription}
        </Text>

        {/* Get Started Button */}
        <Pressable
          onPress={onContinue}
          style={({ pressed }) => [
            styles.buttonWrapper,
            pressed && styles.pressed,
          ]}
        >
          <LinearGradient
            colors={['#35A853', '#167B35']}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              {t.getStarted}
            </Text>

            <MaterialCommunityIcons
              name="arrow-right"
              size={24}
              color="#FFFFFF"
            />
          </LinearGradient>
        </Pressable>

        <Text style={styles.footer}>
          Made for Indian Farmers ❤️
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FAF3',
    paddingHorizontal: 24,
  },

  header: {
    alignItems: 'center',
    marginTop: 25,
  },

  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#218838',
    marginTop: 5,
  },

  tagline: {
    fontSize: 14,
    color: '#667766',
    marginTop: 5,
  },

  illustration: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconBackground: {
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: '#E0F2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  illustrationText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#397D3E',
    marginTop: 20,
  },

  bottom: {
    marginBottom: 20,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#183B22',
    lineHeight: 39,
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    color: '#667766',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 25,
    lineHeight: 24,
  },

  buttonWrapper: {
    borderRadius: 15,
    overflow: 'hidden',
  },

  button: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  pressed: {
    opacity: 0.8,
  },

  footer: {
    textAlign: 'center',
    color: '#899589',
    fontSize: 12,
    marginTop: 20,
  },
});
