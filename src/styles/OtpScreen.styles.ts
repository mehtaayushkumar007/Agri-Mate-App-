import { StyleSheet } from 'react-native';

const OtpScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    paddingHorizontal: 24,
    paddingTop: 65,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#EAF5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#245C36',
    textAlign: 'center',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 15,
    color: '#718071',
    textAlign: 'center',
    lineHeight: 24,
  },

  phoneNumber: {
    color: '#245C36',
    fontWeight: 'bold',
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 30,
  },

  otpInput: {
    width: 48,
    height: 55,
    borderWidth: 1.5,
    borderColor: '#DCE6DA',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245C36',
    textAlign: 'center',
  },

  otpInputFocused: {
    borderColor: '#245C36',
    borderWidth: 2,
    backgroundColor: '#EDF6EB',
  },

  verifyButton: {
    height: 56,
    backgroundColor: '#245C36',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  verifyButtonText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  resendText: {
    fontSize: 14,
    color: '#718071',
  },

  resendButton: {
    marginLeft: 5,
  },

  resendButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245C36',
  },

  timerText: {
    color: '#89958B',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 15,
  },

  backButton: {
    marginTop: 25,
    alignItems: 'center',
  },

  backButtonText: {
    color: '#245C36',
    fontSize: 15,
    fontWeight: '600',
  },

  errorText: {
    color: '#D93636',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },
});

export default OtpScreenStyles;