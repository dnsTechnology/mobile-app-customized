import React from "react";
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";
import {
  BorderRadius,
  getStatusColor,
  getStatusText,
  Spacing,
  Typography,
} from "../../constants/design";
import { DeliveryStatus } from "../../types";
import { responsiveFontSize } from "../../utils/responsive";

interface StatusTagProps {
  status: DeliveryStatus | string;
  size?: "sm" | "md" | "lg";
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const StatusTag: React.FC<StatusTagProps> = ({
  status,
  size = "md",
  style,
  textStyle,
}) => {
  const statusColor = getStatusColor(status);
  const statusText = getStatusText(status);

  const getSizeStyles = () => {
    switch (size) {
      case "sm":
        return {
          paddingHorizontal: Spacing.xs,
          paddingVertical: Spacing.xs / 2,
          fontSize: responsiveFontSize(Typography.fontSize.xs),
        };
      case "lg":
        return {
          paddingHorizontal: Spacing.md,
          paddingVertical: Spacing.sm,
          fontSize: responsiveFontSize(Typography.fontSize.base),
        };
      default: // md
        return {
          paddingHorizontal: Spacing.sm,
          paddingVertical: Spacing.xs,
          fontSize: responsiveFontSize(Typography.fontSize.sm),
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: `${statusColor}15`, // 15% opacity
          borderColor: statusColor,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          paddingVertical: sizeStyles.paddingVertical,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: statusColor,
            fontSize: sizeStyles.fontSize,
          },
          textStyle,
        ]}
      >
        {statusText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  text: {
    fontWeight: Typography.fontWeight.medium,
    textAlign: "center",
  },
});
