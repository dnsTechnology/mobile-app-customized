import React from "react";
import { SafeAreaView, StyleSheet, ViewStyle } from "react-native";
import { Colors, Spacing } from "../../constants/design";

interface SafeAreaWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
  style?: ViewStyle;
  edges?: ("top" | "bottom" | "left" | "right")[];
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({
  children,
  backgroundColor = Colors.background,
  style,
  edges = ["top", "bottom"],
}) => {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }, style]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
});
