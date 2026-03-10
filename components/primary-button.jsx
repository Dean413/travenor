import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const PrimaryButton = ({ title, onPress, onPressWhenDisabled, buttonStyle, disabled }) => {
  const handlePress = () => {
    if (disabled && onPressWhenDisabled) {
      onPressWhenDisabled(); // Call the onPressWhenDisabled method if the button is disabled and onPressWhenDisabled is provided
    } else {
      onPress(); // Call the regular onPress method
    }
  };

  return (
    <TouchableOpacity
      style={{ ...styles.instanceParent, ...(disabled ? styles.disabledButton : buttonStyle) }}
      onPress={handlePress}
      disabled={disabled}
    >
      <View style={styles.signUpWrapper}>
        <Text style={styles.verify}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  signUpWrapper: {
    borderRadius: 16,
    backgroundColor: '#24BAEC',
    width: '100%',
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  instanceParent: {
    width: '100%',
  },

  verify: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: "sfuidisplay",
    color: 'white',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default PrimaryButton;