import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import {
  BorderRadius,
  Colors,
  Shadows,
  Typography,
} from "../../constants/design";
import { getButtonSize } from "../../utils/responsive";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
}) => {
  const buttonSize = getButtonSize(size);
  const isDisabled = disabled || loading;

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: isDisabled ? Colors.gray300 : Colors.primary,
          borderColor: isDisabled ? Colors.gray300 : Colors.primary,
        };
      case "secondary":
        return {
          backgroundColor: isDisabled ? Colors.gray300 : Colors.secondary,
          borderColor: isDisabled ? Colors.gray300 : Colors.secondary,
        };
      case "outline":
        return {
          backgroundColor: Colors.white,
          borderColor: isDisabled ? Colors.gray300 : Colors.primary,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          borderColor: "transparent",
        };
      default:
        return {
          backgroundColor: isDisabled ? Colors.gray300 : Colors.primary,
          borderColor: isDisabled ? Colors.gray300 : Colors.primary,
        };
    }
  };

  const getTextColor = () => {
    if (isDisabled) {
      return variant === "outline" || variant === "ghost"
        ? Colors.gray400
        : Colors.gray500;
    }

    switch (variant) {
      case "outline":
      case "ghost":
        return Colors.primary;
      default:
        return Colors.white;
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          height: buttonSize.height,
          paddingHorizontal: buttonSize.paddingHorizontal,
          backgroundColor: variantStyles.backgroundColor,
          borderColor: variantStyles.borderColor,
        },
        fullWidth && styles.fullWidth,
        variant !== "ghost" && Shadows.sm,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <Text
          style={[
            styles.text,
            {
              fontSize: buttonSize.fontSize,
              color: getTextColor(),
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  fullWidth: {
    width: "100%",
  },
  text: {
    fontWeight: Typography.fontWeight.semibold,
    textAlign: "center",
  },
});
