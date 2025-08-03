import { moderateScale, scale, verticalScale } from "react-native-size-matters";

// Color Palette
export const Colors = {
  // Primary Colors
  primary: "#597ED5",
  primaryDark: "#4A6BC2",
  primaryLight: "#7A9AE8",

  // Secondary Colors
  secondary: "#2563eb",
  secondaryDark: "#1d4ed8",
  secondaryLight: "#3b82f6",

  // Status Colors
  success: "#10b981",
  warning: "#f59e0b",
  error: "#dc2626",
  info: "#0ea5e9",

  // Delivery Status Colors
  pending: "#f59e0b",
  assigned: "#3b82f6",
  inTransit: "#0ea5e9",
  delivered: "#10b981",
  failed: "#dc2626",
  returned: "#f97316",
  cancelled: "#6b7280",

  // Neutral Colors
  white: "#ffffff",
  black: "#000000",
  gray50: "#f8fafc",
  gray100: "#f1f5f9",
  gray200: "#e2e8f0",
  gray300: "#cbd5e1",
  gray400: "#94a3b8",
  gray500: "#64748b",
  gray600: "#475569",
  gray700: "#334155",
  gray800: "#1e293b",
  gray900: "#0f172a",

  // Background Colors
  background: "#ffffff",
  backgroundSecondary: "#f8fafc",
  surface: "#ffffff",
  surfaceSecondary: "#f1f5f9",

  // Text Colors
  textPrimary: "#0f172a",
  textSecondary: "#334155",
  textTertiary: "#64748b",
  textPlaceholder: "#94a3b8",
  textInverse: "#f8fafc",
} as const;

// Typography
export const Typography = {
  // Font Sizes (using moderateScale for responsive text)
  fontSize: {
    xs: moderateScale(12),
    sm: moderateScale(14),
    base: moderateScale(16),
    lg: moderateScale(18),
    xl: moderateScale(20),
    "2xl": moderateScale(24),
    "3xl": moderateScale(28),
    "4xl": moderateScale(32),
    "5xl": moderateScale(36),
  },

  // Font Weights
  fontWeight: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },

  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
} as const;

// Spacing (using scale for responsive spacing)
export const Spacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(20),
  "2xl": scale(24),
  "3xl": scale(32),
  "4xl": scale(40),
  "5xl": scale(48),
  "6xl": scale(64),
} as const;

// Vertical Spacing (using verticalScale for responsive vertical spacing)
export const VerticalSpacing = {
  xs: verticalScale(4),
  sm: verticalScale(8),
  md: verticalScale(12),
  lg: verticalScale(16),
  xl: verticalScale(20),
  "2xl": verticalScale(24),
  "3xl": verticalScale(32),
  "4xl": verticalScale(40),
  "5xl": verticalScale(48),
  "6xl": verticalScale(64),
} as const;

// Border Radius
export const BorderRadius = {
  none: 0,
  sm: scale(2),
  md: scale(4),
  lg: scale(8),
  xl: scale(12),
  "2xl": scale(16),
  full: 9999,
} as const;

// Shadows
export const Shadows = {
  sm: {
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: scale(1),
    },
    shadowOpacity: 0.05,
    shadowRadius: scale(2),
    elevation: 1,
  },
  md: {
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: scale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: scale(4),
    elevation: 3,
  },
  lg: {
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: scale(4),
    },
    shadowOpacity: 0.15,
    shadowRadius: scale(8),
    elevation: 5,
  },
} as const;

// Layout Constants
export const Layout = {
  // Screen padding
  screenPadding: Spacing.lg,

  // Card padding
  cardPadding: Spacing.md,

  // Button heights
  buttonHeight: {
    sm: verticalScale(32),
    md: verticalScale(44),
    lg: verticalScale(52),
  },

  // Input heights
  inputHeight: verticalScale(44),

  // Header height
  headerHeight: verticalScale(56),

  // Tab bar height
  tabBarHeight: verticalScale(60),

  // Minimum touch target size (accessibility)
  minTouchTarget: scale(44),
} as const;

// Animation Durations
export const Animation = {
  fast: 150,
  normal: 250,
  slow: 350,
} as const;

// Status Color Mapping
export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case "pending":
      return Colors.pending;
    case "assigned":
      return Colors.assigned;
    case "in_transit":
    case "in-transit":
      return Colors.inTransit;
    case "delivered":
      return Colors.delivered;
    case "failed":
      return Colors.failed;
    case "returned":
      return Colors.returned;
    case "cancelled":
      return Colors.cancelled;
    default:
      return Colors.gray500;
  }
};

// Status Text Mapping
export const getStatusText = (status: string): string => {
  switch (status.toLowerCase()) {
    case "pending":
      return "Pending";
    case "assigned":
      return "Assigned";
    case "in_transit":
    case "in-transit":
      return "In Transit";
    case "delivered":
      return "Delivered";
    case "failed":
      return "Failed";
    case "returned":
      return "Returned";
    case "cancelled":
      return "Cancelled";
    default:
      return "Unknown";
  }
};
