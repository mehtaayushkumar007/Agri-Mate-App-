import { StyleSheet } from 'react-native';

const LanguageScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    paddingHorizontal: 24,
    paddingTop: 55,
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#245C36',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: '#718071',
    lineHeight: 23,
  },

  languageList: {
    marginTop: 15,
  },

  languageCard: {
    minHeight: 75,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E9DE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 14,
  },

  selectedLanguageCard: {
    borderColor: '#245C36',
    borderWidth: 2,
    backgroundColor: '#EDF6EB',
  },

  languageName: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#263B2B',
  },

  languageSubtext: {
    fontSize: 13,
    color: '#89958B',
    marginTop: 4,
  },

  radioOuter: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#AAB7AA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  radioSelected: {
    borderColor: '#245C36',
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#245C36',
  },

  continueButton: {
    height: 55,
    backgroundColor: '#245C36',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  continueButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footerText: {
    textAlign: 'center',
    color: '#89958B',
    fontSize: 12,
    marginTop: 20,
  },
});

export default LanguageScreenStyles;