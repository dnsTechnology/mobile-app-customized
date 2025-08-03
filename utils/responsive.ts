import { Dimensions, PixelRatio } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

// Get device dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Device type detection
export const isTablet = () => {
  const pixelDensity = PixelRatio.get();
  const adjustedWidth = SCREEN_WIDTH * pixelDensity;
  const adjustedHeight = SCREEN_HEIGHT * pixelDensity;

  return adjustedWidth >= 1000 || adjustedHeight >= 1000;
};

export const isSmallDevice = () => {
  return SCREEN_WIDTH < 375;
};

export const isLargeDevice = () => {
  return SCREEN_WIDTH > 414;
};

// Responsive scaling functions
export const responsiveScale = (size: number): number => {
  return scale(size);
};

export const responsiveVerticalScale = (size: number): number => {
  return verticalScale(size);
};

export const responsiveModerateScale = (
  size: number,
  factor?: number
): number => {
  return moderateScale(size, factor);
};

// Responsive font size based on device type
export const responsiveFontSize = (size: number): number => {
  if (isTablet()) {
    return moderateScale(size, 0.3);
  } else if (isSmallDevice()) {
    return moderateScale(size, 0.1);
  } else if (isLargeDevice()) {
    return moderateScale(size, 0.2);
  }
  return moderateScale(size);
};

// Responsive spacing based on device type
export const responsiveSpacing = (size: number): number => {
  if (isTablet()) {
    return scale(size * 1.2);
  } else if (isSmallDevice()) {
    return scale(size * 0.9);
  }
  return scale(size);
};

// Get responsive dimensions
export const getResponsiveDimensions = () => ({
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  isTablet: isTablet(),
  isSmallDevice: isSmallDevice(),
  isLargeDevice: isLargeDevice(),
});

// Responsive grid system
export const getGridColumns = (): number => {
  if (isTablet()) {
    return 3;
  } else if (isLargeDevice()) {
    return 2;
  }
  return 1;
};

// Responsive card width
export const getCardWidth = (padding: number = 16): number => {
  const columns = getGridColumns();
  const totalPadding = padding * (columns + 1);
  return (SCREEN_WIDTH - totalPadding) / columns;
};

// Responsive modal width
export const getModalWidth = (): number => {
  if (isTablet()) {
    return SCREEN_WIDTH * 0.6;
  } else if (isLargeDevice()) {
    return SCREEN_WIDTH * 0.85;
  }
  return SCREEN_WIDTH * 0.9;
};

// Responsive button size
export const getButtonSize = (size: "sm" | "md" | "lg" = "md") => {
  const sizes = {
    sm: {
      height: verticalScale(32),
      paddingHorizontal: scale(12),
      fontSize: responsiveFontSize(14),
    },
    md: {
      height: verticalScale(44),
      paddingHorizontal: scale(16),
      fontSize: responsiveFontSize(16),
    },
    lg: {
      height: verticalScale(52),
      paddingHorizontal: scale(20),
      fontSize: responsiveFontSize(18),
    },
  };

  return sizes[size];
};
