import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface InputTextCustomProps extends TextInputProps {
  title?: string;
  placeholder?: string;
  width?: string | number;
  height?: number;
  backgroundColor?: string;
  textColor?: string;
  secure?: boolean; // pour mot de passe
}

const InputTextCustom: React.FC<InputTextCustomProps> = ({
  title,
  placeholder,
  width = '100%',
  height = 50,
  backgroundColor = '#f2f2f2',
  textColor = '#000',
  secure = false,
  style,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[{ width: width as any }, styles.container]}>
      {title && <Text style={styles.title}>{title}</Text>}

      <TextInput
        style={[
          styles.input,
          {
            height,
            backgroundColor,
            color: textColor,
            borderColor: isFocused ? '#ee336a' : '#ccc',
          },
          style,
        ]}
        placeholder={placeholder}
        placeholderTextColor="black"
        secureTextEntry={secure}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  title: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
    opacity:0.23
  },
});

export default InputTextCustom;
