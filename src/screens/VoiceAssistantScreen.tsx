
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import * as Speech from 'expo-speech';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';

type Language = 'hi-IN' | 'en-US';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

type Props = {
  farmerName?: string;
  onLogout: () => void;
  onOpenDashboard: () => void;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export default function VoiceAssistantScreen({
  farmerName = 'Farmer',
  onLogout,
  onOpenDashboard,
}: Props) {
  const [language, setLanguage] = useState<Language>('hi-IN');
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState('');

  const requestInProgress = useRef(false);

  const isHindi = language === 'hi-IN';

  useSpeechRecognitionEvent('start', () => {
    setListening(true);
    setError('');
  });

  useSpeechRecognitionEvent('end', () => {
    setListening(false);
  });

  useSpeechRecognitionEvent('result', (event) => {
    const result = event.results?.[0];
    if (result?.transcript && event.isFinal) {
      askAssistant(result.transcript);
    }
  });

  useSpeechRecognitionEvent('error', (event) => {
    setListening(false);

    if (event.error !== 'aborted') {
      setError(event.message || 'Speech recognition failed.');
    }
  });

  useEffect(() => {
    return () => {
      try {
        ExpoSpeechRecognitionModule.abort();
      } catch {}
      Speech.stop();
    };
  }, []);

  const speak = (text: string) => {
    Speech.stop();

    Speech.speak(text, {
      language,
      rate: 0.9,
      pitch: 1.0,
    });
  };

  const startListening = async () => {
    if (loading || listening) return;

    try {
      setError('');

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Microphone permission',
          'Please allow microphone access to use the voice assistant.'
        );
        return;
      }

      Speech.stop();

      ExpoSpeechRecognitionModule.start({
        lang: language,
        interimResults: false,
        continuous: false,
        maxAlternatives: 1,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not start microphone.');
    }
  };

  const askAssistant = async (question: string) => {
    const cleanQuestion = question.trim();

    if (!cleanQuestion || requestInProgress.current) return;

    requestInProgress.current = true;
    setLoading(true);
    setError('');

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: cleanQuestion,
    };

    setMessages((previous) => [...previous, userMessage]);

    try {
      if (!API_URL) {
        throw new Error(
          'AI server URL is missing. Configure EXPO_PUBLIC_API_URL.'
        );
      }

      const response = await fetch(`${API_URL}/api/assistant/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: cleanQuestion,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI server request failed.');
      }

      const answer = String(data.reply || '').trim();

      if (!answer) {
        throw new Error('AI returned an empty response.');
      }

      const assistantMessage: Message = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        text: answer,
      };

      setMessages((previous) => [...previous, assistantMessage]);
      speak(answer);
    } catch (e: any) {
      const message =
        e?.message || 'Something went wrong. Please try again.';

      setError(message);
      Alert.alert('Agri-Mate', message);
    } finally {
      setLoading(false);
      requestInProgress.current = false;
    }
  };

  const clearConversation = () => {
    Speech.stop();
    setMessages([]);
    setError('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Agri-Mate 🌱</Text>
          <Text style={styles.greeting}>
            {isHindi ? `नमस्ते, ${farmerName}` : `Hello, ${farmerName}`}
          </Text>
        </View>

        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>
            {isHindi ? 'लॉगआउट' : 'Logout'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.languageRow}>
        <Text style={styles.languageLabel}>
          {isHindi ? 'भाषा चुनें' : 'Choose language'}
        </Text>

        <View style={styles.languageButtons}>
          <TouchableOpacity
            onPress={() => setLanguage('hi-IN')}
            style={[
              styles.languageButton,
              isHindi && styles.selectedLanguage,
            ]}
          >
            <Text style={[styles.languageText, isHindi && styles.selectedText]}>
              हिंदी
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setLanguage('en-US')}
            style={[
              styles.languageButton,
              !isHindi && styles.selectedLanguage,
            ]}
          >
            <Text style={[styles.languageText, !isHindi && styles.selectedText]}>
              English
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.intro}>
        <Text style={styles.introTitle}>
          {isHindi ? 'मैं आपकी कैसे मदद करूँ?' : 'How can I help you today?'}
        </Text>

        <Text style={styles.introSubtitle}>
          {isHindi
            ? 'खेती से जुड़ा अपना सवाल बोलकर पूछें।'
            : 'Speak naturally and ask anything about farming.'}
        </Text>
      </View>

      <ScrollView
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
      >
        {messages.length === 0 ? (
          <View style={styles.examples}>
            <Text style={styles.examplesTitle}>
              {isHindi ? 'आप ऐसे पूछ सकते हैं' : 'Try asking'}
            </Text>

            {(
              isHindi
                ? [
                    'मेरे खेत के लिए कौन सी फसल अच्छी रहेगी?',
                    'गेहूँ की बुवाई कब करनी चाहिए?',
                    'मेरी मिट्टी के लिए कौन सी फसल सही है?',
                  ]
                : [
                    'Which crop is suitable for my farm?',
                    'When should I sow wheat?',
                    'Which crop is suitable for my soil?',
                  ]
            ).map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.example}
                onPress={() => askAssistant(item)}
                disabled={loading}
              >
                <Text style={styles.exampleText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          messages.map((item) => (
            <View
              key={item.id}
              style={[
                styles.message,
                item.role === 'user'
                  ? styles.userMessage
                  : styles.aiMessage,
              ]}
            >
              <Text style={styles.messageLabel}>
                {item.role === 'user'
                  ? isHindi ? 'आप' : 'You'
                  : 'Agri-Mate AI'}
              </Text>

              <Text style={styles.messageText}>{item.text}</Text>

              {item.role === 'assistant' && (
                <TouchableOpacity onPress={() => speak(item.text)}>
                  <Text style={styles.listenAgain}>
                    🔊 {isHindi ? 'फिर से सुनें' : 'Listen again'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.voiceArea}>
        {loading ? (
          <>
            <ActivityIndicator size="large" color="#167D3E" />
            <Text style={styles.status}>
              {isHindi ? 'AI जवाब तैयार कर रहा है...' : 'AI is thinking...'}
            </Text>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[
                styles.micButton,
                listening && styles.micActive,
              ]}
              onPress={startListening}
              disabled={listening}
              activeOpacity={0.8}
            >
              <Text style={styles.micIcon}>
                {listening ? '🎙️' : '🎤'}
              </Text>
            </TouchableOpacity>

            <Text style={styles.status}>
              {listening
                ? isHindi
                  ? 'सुन रहा हूँ... बोलिए'
                  : 'Listening... Speak now'
                : isHindi
                  ? 'बोलने के लिए माइक दबाएँ'
                  : 'Tap the microphone to speak'}
            </Text>
          </>
        )}

        <View style={styles.bottomActions}>
          <TouchableOpacity onPress={clearConversation}>
            <Text style={styles.actionText}>
              {isHindi ? 'नई बातचीत' : 'New conversation'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onOpenDashboard}>
            <Text style={styles.actionText}>
              {isHindi ? 'डैशबोर्ड' : 'Dashboard'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F9F4' },
  header: {
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { fontSize: 22, fontWeight: '800', color: '#176B38' },
  greeting: { fontSize: 15, color: '#526052', marginTop: 4 },
  logoutButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: '#FDE8E7',
    borderRadius: 10,
  },
  logoutText: { color: '#B42318', fontWeight: '700' },
  languageRow: {
    marginHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  languageLabel: { color: '#45534A', fontWeight: '600' },
  languageButtons: { flexDirection: 'row', gap: 8 },
  languageButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: '#E5EDE5',
  },
  selectedLanguage: { backgroundColor: '#176B38' },
  languageText: { color: '#34443A', fontWeight: '600' },
  selectedText: { color: '#FFFFFF' },
  intro: { padding: 20, alignItems: 'center' },
  introTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1D3926',
    textAlign: 'center',
  },
  introSubtitle: {
    fontSize: 14,
    color: '#68766C',
    marginTop: 8,
    textAlign: 'center',
  },
  chat: { flex: 1 },
  chatContent: { padding: 18, paddingBottom: 30 },
  examples: { gap: 12 },
  examplesTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#324B38',
    marginBottom: 4,
  },
  example: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE8DD',
    padding: 15,
    borderRadius: 13,
  },
  exampleText: { color: '#354B3A', fontSize: 14 },
  message: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    maxWidth: '90%',
  },
  userMessage: {
    backgroundColor: '#DDF2E2',
    alignSelf: 'flex-end',
  },
  aiMessage: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#E1E9E1',
  },
  messageLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#53715B',
    marginBottom: 6,
  },
  messageText: { fontSize: 15, lineHeight: 23, color: '#24352A' },
  listenAgain: {
    color: '#167D3E',
    fontWeight: '700',
    marginTop: 12,
  },
  error: {
    color: '#B42318',
    textAlign: 'center',
    marginHorizontal: 15,
    marginBottom: 8,
  },
  voiceArea: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E6EDE6',
  },
  micButton: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#176B38',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  micActive: { backgroundColor: '#D94343' },
  micIcon: { fontSize: 34 },
  status: { color: '#506052', fontWeight: '600', marginTop: 12 },
  bottomActions: {
    width: '100%',
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionText: { color: '#176B38', fontWeight: '700' },
});
