import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../../components/back-button';
import PrimaryButton from '../../components/primary-button';
import { supabase } from '../../utils/travel-api';

const VerifyCode = (props) => { 
  const local = useLocalSearchParams()
  const [countDown, setCountDown] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const [loading, setLoading] = useState(false)
  const {width, height} = useWindowDimensions()
  const [otp, setOtp] = useState(['', '', '', '', '', '', ]);
  const inputs = useRef([]);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const maskEmail = (email) => {
    const [name, domain] = email.split("@");
  
    if (name.length <= 3) {
      return `${name[0]}***@${domain}`;
    }
    
    return `${name.slice(0, 3)}***@${domain}`;
  };

  const originalEmail = local.email
  const maskedEmail = maskEmail(originalEmail);


  useEffect(()=>{
    if(countDown === 0) {
      setCanResend(true)
      return
    }

    const timer = setTimeout(() => {
      setCountDown(countDown - 1)
    }, 1000);

    return () => clearTimeout(timer)
  }, [countDown])

  useEffect(() => {
    // Enable the button if the OTP array is filled
    if (otp.every(digit => digit !== '')) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [otp]);

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move focus to the next box if the current one has a value
    if (value && index < newOtp.length - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleBackspacePress = (index) => {
    // Move focus to the previous box if Backspace is pressed on an empty box
    if (!otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleOtpSubmit = async() => {
    setLoading(true)
    setIsButtonDisabled(true)
    const {error: otpError} = await supabase.auth.verifyOtp({
      email: originalEmail,
      token: otp.join(""),
      type: "recovery"
    });

    console.log(otp.join("")); 

    if (otpError) {
      setLoading(false)
      setIsButtonDisabled(false)
      Alert.alert("invalid otp", otpError.message)
      return
    }
    Alert.alert("success")
    setTimeout(() => {
            router.replace("/new-password");
        }, 800);

    
  };

  

  const handleButtonPress = () => {
    console.log(otp.join(''));
  };

  const handleResendOtp = async () => {
    if (!canResend) return

    const {error} = await supabase.auth.resetPasswordForEmail(originalEmail)

    if(error) {
      Alert.alert("error", error.message)
      return
    }

    Alert.alert("New Otp sent to your mail")
    setCountDown(60)
    setCanResend(false)
  };

  const handleButtonDisabledPress = () => {
    console.log('Button is disabled');
  };

  const handleDisableButton = () => {
    setIsButtonDisabled(true);
  };

  const handleEnableButton = () => {
    setIsButtonDisabled(false);
  };

  return (
    <SafeAreaView style={styles.container}>
         <BackButton />
          <View style={[styles.verificationHeader, {width: width/1.2,}]}>
            <Text style={{fontFamily: "sfuidisplay", fontSize: 26}}>OTP Verification</Text>
            <Text style={{fontFamily: "sfuilight", fontSize: 16, textAlign: "center"}}>Please check your email {maskedEmail} to see the verification code</Text>
        </View>
        <Text style={styles.otpCode}>OTP Code</Text>
      <View style={styles.otpContainer}>
       
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.box}
            maxLength={1}
            keyboardType="numeric"
            onChangeText={(value) => handleOtpChange(value, index)}
            value={digit}
            ref={(input) => {
              inputs.current[index] = input;
            }}
            onSubmitEditing={
              index === otp.length - 1 ? handleOtpSubmit : undefined
            }
            onKeyPress={({ nativeEvent: { key } }) =>
              key === 'Backspace' ? handleBackspacePress(index) : null
            }
          />
        ))}
      </View>

      <View style={{ width: '100%', alignItems: 'center', paddingHorizontal: 20 }}>
        <PrimaryButton
          title={loading ? "verifying..." : "verify"}
          onPress={handleOtpSubmit}
          buttonStyle={{opacity: loading ? 0.5 : 1}}
          onPressWhenDisabled={handleButtonDisabledPress}
          disabled={isButtonDisabled}
        />
      </View>

      <TouchableOpacity onPress={handleResendOtp} style={styles.resendCodeWrapper}>
        <Text style={[styles.resendCode, {color: canResend ? "#24BAEC" : '#7a7a7a' }]}>{canResend ? "Resend Otp" : `Resend in ${countDown}s`}</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 0
  },
  box: {
    width: 50,
    height: 56,
    backgroundColor: "#F7F7F9",
    margin: 8,
    fontFamily: "sfuimedium",
    textAlign: 'center',
    fontSize: 20,
    borderRadius: 12,
  },

  otpCode : {
    marginLeft: 30,
    fontFamily: "sfuidisplay",
    fontSize: 20
  },

   verificationHeader : {
        display: "flex", 
        alignItems: "center", 
        height: 66, justifyContent: "space-around", 
        marginHorizontal: "auto",
        marginBottom: 40,
        marginTop: 50
        
    },

  signUpWrapperFlexBox: {
    marginTop: 40,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  notReceivedA: {
    color: '#7a7a7a',
  },
  resendCodeTypo: {
    textAlign: 'center',
    fontFamily: 'Manrope-Medium',
    fontWeight: '500',
    lineHeight: 24,
    fontSize: 14,
  },
  resendCode: {
    color:  '#7D848D',
    fontFamily: "sfuilight",
    fontSize: 14,
  },
  resendCodeWrapper: {
    marginLeft: 25,
    marginTop: 8,
    flexDirection: 'row',
  },
});

export default VerifyCode;