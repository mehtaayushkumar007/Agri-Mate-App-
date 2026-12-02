
import {
  getAuth,
  signInWithPhoneNumber,
} from '@react-native-firebase/auth';

// Firebase authentication instance
const auth = getAuth();

// Send OTP to an Indian mobile number
export const sendPhoneOtp = async (mobileNumber: string) => {
  const cleanedNumber = mobileNumber.replace(/\D/g, '');

  if (!/^[6-9]\d{9}$/.test(cleanedNumber)) {
    throw new Error('Please enter a valid 10-digit Indian mobile number.');
  }

  const phoneNumber = `+91${cleanedNumber}`;

  const confirmation = await signInWithPhoneNumber(
    auth,
    phoneNumber
  );

  return confirmation;
};

// Verify OTP entered by the farmer
export const verifyPhoneOtp = async (
  confirmation: Awaited<ReturnType<typeof sendPhoneOtp>>,
  otp: string
) => {
  if (!/^\d{6}$/.test(otp)) {
    throw new Error('Please enter a valid 6-digit OTP.');
  }

  const result = await confirmation.confirm(otp);

  return result.user;
};
