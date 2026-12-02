import { StyleSheet } from 'react-native';

const WelcomeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#EAF5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    width: 85,
    height: 85,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#245C36',
    textAlign: 'center',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    color: '#647568',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 35,
  },

  illustrationContainer: {
    width: '100%',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },

  primaryButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#245C36',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    elevation: 3,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  footerText: {
    fontSize: 12,
    color: '#89958B',
    marginTop: 25,
    textAlign: 'center',
  },
});

export default WelcomeScreenStyles;