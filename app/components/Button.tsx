import React from "react";
import { Text, TextStyle, TouchableOpacity, ViewStyle } from "react-native";

interface ButtonProps {
  title: string;
  height?: string | number;      // ex: '80%' ou 200
  width?: string | number;        // ex: '80%' ou 200
  backgroundColor?: string;       // couleur de fond
  textColor?: string;             // couleur du texte
  borderRadius?: number;          // arrondi
  borderColor?: string;           // couleur de bordure
  borderWidth?: number;           // épaisseur de la bordure
  onPress?: () => void;           // fonction au clic
  style?: ViewStyle;              // style additionnel
  textStyle?: TextStyle;          // style texte additionnel
}

const Button: React.FC<ButtonProps> = ({
  title,
  width = "100%",
  backgroundColor = "#ee336a",
  textColor = "#fff",
  borderRadius = 0,
  borderColor = "transparent",
  borderWidth = 0,
  onPress,
  style,
  textStyle,
  height,
}) => {
  return (
    <TouchableOpacity
    onPress={onPress}
    style={[
        {
        width: width as any,
        backgroundColor,
        borderRadius,
        borderColor,
        borderWidth,
        paddingVertical: 12,
        alignItems: "center",
        justifyContent: "center",
        height: height as any,
        },
        style,
    ]}
    >

      <Text style={[{ color: textColor, fontWeight: "bold",fontSize:14,fontFamily:'Montserrat-SemiBold' }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
