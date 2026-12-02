
export type LanguageCode = 'hi-IN' | 'en-IN';

export const translations = {
  'hi-IN': {
    // Welcome Screen
    welcomeTitle: 'Agri-Mate में आपका स्वागत है',
    welcomeDescription: 'स्मार्ट खेती, बेहतर भविष्य',
    getStarted: 'शुरू करें',

    // Language Screen
    chooseLanguage: 'अपनी भाषा चुनें',
    chooseLanguageSubtitle: 'आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें',
    languageInstruction: 'आप अपनी चुनी हुई भाषा में Agri-Mate से बात कर सकते हैं',
    continue: 'आगे बढ़ें',

    // Login Screen
    greeting: 'नमस्ते किसान भाई!',
    loginTitle: 'Agri-Mate में लॉगिन करें',
    loginSubtitle: 'आगे बढ़ने के लिए लॉगिन का तरीका चुनें',
    voiceLogin: 'आवाज़ से लॉगिन करें',
    manualLogin: 'मोबाइल नंबर से लॉगिन करें',
    register: 'नया किसान पंजीकरण',

    // Voice Assistant
    voicePrompt: 'कृपया बोलना शुरू करें',
    listening: 'आपकी आवाज़ सुनी जा रही है...',
    stopListening: 'सुनना बंद करें',
    speakNow: 'अब बोलें',

    // Farmer Details
    farmerName: 'किसान का नाम',
    mobileNumber: 'मोबाइल नंबर',
    village: 'गाँव',
    state: 'राज्य',
    submit: 'जमा करें',
    or: 'या',
newFarmer: 'नए किसान हैं?',
footer: 'आपकी खेती, हमारी जिम्मेदारी ❤️',
manualTitle: 'मोबाइल नंबर से लॉगिन करें',
manualDescription: 'अपना मोबाइल नंबर दर्ज करें। हम आपको OTP भेजेंगे।',
mobileLabel: 'मोबाइल नंबर',
mobilePlaceholder: '10 अंकों का नंबर दर्ज करें',
mobileHelper: 'कृपया अपना 10 अंकों का मोबाइल नंबर दर्ज करें।',
sendOtp: 'OTP भेजें',
privacyMessage: 'आपकी जानकारी सुरक्षित रखी जाएगी।',
invalidNumberTitle: 'गलत मोबाइल नंबर',
invalidNumberMessage: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
otpTitle: 'मोबाइल नंबर सत्यापित करें',
otpDescription: 'आपके मोबाइल नंबर पर भेजा गया 6 अंकों का OTP दर्ज करें।',
enterOtp: 'OTP दर्ज करें',
verifyOtp: 'OTP सत्यापित करें',
resendIn: 'OTP दोबारा भेजें:',
resendOtp: 'OTP दोबारा भेजें',
invalidOtpTitle: 'गलत OTP',
invalidOtpMessage: 'कृपया 6 अंकों का OTP दर्ज करें।',
  },

  'en-IN': {
    // Welcome Screen
    welcomeTitle: 'Welcome to Agri-Mate',
    welcomeDescription: 'Smart Farming, Better Future',
    getStarted: 'Get Started',

    // Language Screen
    chooseLanguage: 'Choose Your Language',
    chooseLanguageSubtitle: 'Select your preferred language to continue',
    languageInstruction: 'You can talk to Agri-Mate in your selected language',
    continue: 'Continue',

    // Login Screen
    greeting: 'Hello, Farmer!',
    loginTitle: 'Login to Agri-Mate',
    loginSubtitle: 'Choose how you want to continue',
    voiceLogin: 'Login with Voice',
    manualLogin: 'Login with Mobile Number',
    register: 'New Farmer Registration',

    // Voice Assistant
    voicePrompt: 'Please start speaking',
    listening: 'Listening to your voice...',
    stopListening: 'Stop Listening',
    speakNow: 'Speak Now',

    // Farmer Details
    farmerName: 'Farmer Name',
    mobileNumber: 'Mobile Number',
    village: 'Village',
    state: 'State',
    submit: 'Submit',
    or: 'OR',
newFarmer: 'Are you a new farmer?',
footer: 'Your farming, our responsibility ❤️',
manualTitle: 'Login with Mobile Number',
manualDescription: 'Enter your mobile number. We will send you an OTP.',
mobileLabel: 'Mobile Number',
mobilePlaceholder: 'Enter 10-digit number',
mobileHelper: 'Please enter your valid 10-digit mobile number.',
sendOtp: 'Send OTP',
privacyMessage: 'Your information will remain secure.',
invalidNumberTitle: 'Invalid Mobile Number',
invalidNumberMessage: 'Please enter a valid 10-digit mobile number.',
otpTitle: 'Verify Mobile Number',
otpDescription: 'Enter the 6-digit OTP sent to your mobile number.',
enterOtp: 'Enter OTP',
verifyOtp: 'Verify OTP',
resendIn: 'Resend OTP in:',
resendOtp: 'Resend OTP',
invalidOtpTitle: 'Invalid OTP',
invalidOtpMessage: 'Please enter a valid 6-digit OTP.',
  },
} as const;
