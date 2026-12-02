import { StyleSheet } from 'react-native';

const ManualLoginScreenStyles = StyleSheet.create({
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

  formContainer: {
    marginTop: 15,
  },

  inputGroup: {
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#344B38',
    marginBottom: 9,
  },

  inputContainer: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE6DA',
    paddingHorizontal: 15,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#263B2B',
  },

  inputIcon: {
    marginRight: 12,
  },

  passwordToggle: {
    padding: 8,
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 5,
    marginBottom: 20,
  },

  forgotPasswordText: {
    fontSize: 14,
    color: '#245C36',
    fontWeight: '600',
  },

  loginButton: {
    height: 56,
    backgroundColor: '#245C36',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  bottomText: {
    fontSize: 14,
    color: '#718071',
  },

  linkText: {
    fontSize: 14,
    color: '#245C36',
    fontWeight: 'bold',
  },
});

export default ManualLoginScreenStyles;