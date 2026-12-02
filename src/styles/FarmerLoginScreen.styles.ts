import { StyleSheet } from 'react-native';

const FarmerLoginScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    paddingHorizontal: 24,
    paddingTop: 55,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  illustrationContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#EAF5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#245C36',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: '#718071',
    textAlign: 'center',
    lineHeight: 23,
  },

  formContainer: {
    width: '100%',
    marginTop: 15,
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#344B38',
    marginBottom: 10,
  },

  phoneInputContainer: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE6DA',
    borderRadius: 14,
    paddingHorizontal: 15,
  },

  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#245C36',
    marginRight: 12,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#263B2B',
  },

  primaryButton: {
    height: 56,
    backgroundColor: '#245C36',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    elevation: 3,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  voiceButton: {
    height: 55,
    borderWidth: 1.5,
    borderColor: '#245C36',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  voiceButtonText: {
    color: '#245C36',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#DCE6DA',
  },

  dividerText: {
    color: '#89958B',
    marginHorizontal: 12,
    fontSize: 13,
  },

  manualLoginText: {
    color: '#245C36',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },

  footerText: {
    color: '#89958B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 30,
  },
});

export default FarmerLoginScreenStyles;