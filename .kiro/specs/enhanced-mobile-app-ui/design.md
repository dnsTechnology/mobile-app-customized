# Design Document

## Overview

The enhanced mobile app UI will transform the existing nex-mobile app into a comprehensive delivery management system with role-based interfaces. The design focuses on creating intuitive, responsive, and professional interfaces for delivery couriers, administrators, and general users, with emphasis on real-time delivery tracking, efficient task management, and seamless user experience across different device sizes.

## Architecture

### Application Structure

```
nex-mobile/
├── app/
│   ├── _layout.tsx (Enhanced navigation)
│   ├── index.tsx (Improved home screen)
│   ├── admin/
│   │   ├── login.tsx (Admin login)
│   │   ├── dashboard.tsx (Admin dashboard)
│   │   └── users.tsx (User management)
│   ├── delivery/
│   │   ├── login.tsx (Courier login)
│   │   ├── dashboard.tsx (Delivery dashboard)
│   │   ├── details/[id].tsx (Delivery details)
│   │   ├── proof-of-delivery.tsx (POD screen)
│   │   └── history.tsx (Delivery history)
│   └── components/
│       ├── ui/ (Reusable UI components)
│       ├── forms/ (Form components)
│       └── delivery/ (Delivery-specific components)
```

### Navigation Architecture

- **Stack Navigation**: Primary navigation using expo-router
- **Tab Navigation**: Within delivery dashboard for status filtering
- **Modal Navigation**: For status updates and proof of delivery
- **Deep Linking**: Support for delivery detail navigation

### State Management

- **Local State**: React hooks for component-level state
- **Global State**: Context API for user authentication and app-wide state
- **Offline Storage**: AsyncStorage for caching delivery data and user preferences
- **Form State**: React Hook Form for complex form validation

## Components and Interfaces

### Core UI Components

#### 1. Enhanced Layout Component

```typescript
interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  headerTitle?: string;
  backgroundColor?: string;
}
```

#### 2. Delivery Card Component

```typescript
interface DeliveryCardProps {
  delivery: {
    id: string;
    recipientName: string;
    address: string;
    shipmentId: string;
    eta: string;
    status: "pending" | "in-transit" | "delivered" | "failed";
    codAmount?: number;
  };
  onPress: (id: string) => void;
  onStatusUpdate: (id: string, status: string) => void;
}
```

#### 3. Status Filter Component

```typescript
interface StatusFilterProps {
  activeStatus: string;
  onStatusChange: (status: string) => void;
  counts: {
    pending: number;
    inTransit: number;
    delivered: number;
    failed: number;
  };
}
```

#### 4. Search Bar Component

```typescript
interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  debounceMs?: number;
}
```

### Screen-Specific Components

#### 1. Delivery Dashboard Screen

- **Header**: Search bar with filter options
- **Status Tabs**: Segmented control for delivery status filtering
- **Delivery List**: FlatList with optimized rendering for performance
- **Empty States**: Custom components for no deliveries scenarios
- **Pull-to-Refresh**: Native refresh control integration

#### 2. Delivery Details Screen

- **Sticky Header**: Shipment ID and navigation
- **Map Section**: Interactive map with route display
- **Info Cards**: Collapsible sections for recipient and package details
- **Action Buttons**: Fixed bottom section with primary actions
- **Loading States**: Skeleton loaders for async content

#### 3. Proof of Delivery Screen

- **Signature Canvas**: Full-screen signature capture
- **Image Upload**: Camera/gallery integration with preview
- **Form Validation**: Real-time validation with error states
- **Progress Indicator**: Upload progress and compression feedback

## Data Models

### User Models

```typescript
interface User {
  id: string;
  email: string;
  role: "admin" | "courier" | "user";
  name: string;
  phone?: string;
  isActive: boolean;
}

interface CourierProfile extends User {
  vehicleType: string;
  licenseNumber: string;
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
}
```

### Delivery Models

```typescript
interface Delivery {
  id: string;
  shipmentId: string;
  status: "pending" | "in-transit" | "delivered" | "failed" | "returned";
  recipient: {
    name: string;
    phone: string;
    address: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  package: {
    weight: number;
    type: string;
    notes?: string;
    codAmount?: number;
  };
  courier: {
    id: string;
    name: string;
  };
  timestamps: {
    created: Date;
    assigned: Date;
    started?: Date;
    completed?: Date;
  };
  eta?: Date;
  proofOfDelivery?: {
    signature: string;
    photos: string[];
    notes?: string;
  };
}
```

### Form Models

```typescript
interface LoginForm {
  email: string;
  password: string;
}

interface StatusUpdateForm {
  status: "delivered" | "failed" | "returned";
  reason?: string;
  notes?: string;
}

interface ProofOfDeliveryForm {
  signature: string;
  statementImage: string;
  parcelPhoto?: string;
  notes?: string;
}
```

## Error Handling

### Error Types and Handling Strategy

#### 1. Network Errors

- **Offline Detection**: Monitor network connectivity
- **Retry Mechanism**: Exponential backoff for failed requests
- **Cached Data**: Display cached content when offline
- **Sync Queue**: Queue actions for when connectivity returns

#### 2. Validation Errors

- **Real-time Validation**: Immediate feedback on form inputs
- **Error Messages**: Clear, actionable error descriptions
- **Field Highlighting**: Visual indicators for invalid fields
- **Accessibility**: Screen reader compatible error announcements

#### 3. Authentication Errors

- **Session Management**: Automatic token refresh
- **Logout Handling**: Graceful session expiration
- **Security Errors**: Generic messages to prevent information leakage
- **Biometric Fallback**: Alternative authentication methods

#### 4. Data Loading Errors

- **Skeleton Loading**: Placeholder content during loading
- **Error Boundaries**: Catch and handle component errors
- **Retry Options**: User-initiated retry mechanisms
- **Fallback Content**: Default content when data unavailable

## Testing Strategy

### Unit Testing

- **Component Testing**: React Native Testing Library for UI components
- **Hook Testing**: Custom hooks with @testing-library/react-hooks
- **Utility Functions**: Jest for business logic and helper functions
- **Form Validation**: Comprehensive validation rule testing

### Integration Testing

- **Navigation Testing**: Screen transitions and deep linking
- **API Integration**: Mock API responses and error scenarios
- **Storage Testing**: AsyncStorage operations and data persistence
- **Authentication Flow**: Complete login/logout scenarios

### End-to-End Testing

- **Detox Framework**: Automated E2E testing for critical user flows
- **User Scenarios**: Complete delivery workflow testing
- **Cross-Platform**: iOS and Android compatibility testing
- **Performance Testing**: Memory usage and rendering performance

### Accessibility Testing

- **Screen Reader**: VoiceOver and TalkBack compatibility
- **Color Contrast**: WCAG compliance for visual elements
- **Touch Targets**: Minimum 44pt touch target verification
- **Keyboard Navigation**: Alternative input method support

## UI/UX Design Specifications

### Design System

#### Color Palette

```typescript
const colors = {
  primary: "#597ED5",
  primaryDark: "#4A6BC2",
  secondary: "#F8FAFC",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  text: {
    primary: "#1F2937",
    secondary: "#6B7280",
    light: "#9CA3AF",
  },
  background: {
    primary: "#FFFFFF",
    secondary: "#F9FAFB",
    card: "#FFFFFF",
  },
  border: "#E5E7EB",
};
```

#### Typography Scale

```typescript
const typography = {
  h1: { fontSize: 32, fontWeight: "bold", lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: "bold", lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: "600", lineHeight: 28 },
  body: { fontSize: 16, fontWeight: "normal", lineHeight: 24 },
  caption: { fontSize: 14, fontWeight: "normal", lineHeight: 20 },
  small: { fontSize: 12, fontWeight: "normal", lineHeight: 16 },
};
```

#### Spacing System

```typescript
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

### Responsive Design

#### Breakpoints

- **Small**: < 375px (iPhone SE)
- **Medium**: 375px - 414px (Standard phones)
- **Large**: > 414px (Large phones, tablets)

#### Layout Adaptations

- **Card Sizing**: Dynamic width based on screen size
- **Typography**: Scaled font sizes using react-native-size-matters
- **Touch Targets**: Minimum 44pt with adaptive spacing
- **Navigation**: Collapsible elements on smaller screens

### Animation and Interactions

#### Micro-interactions

- **Button Press**: Scale and opacity feedback
- **Card Tap**: Subtle elevation change
- **Status Updates**: Color transition animations
- **Loading States**: Skeleton shimmer effects

#### Screen Transitions

- **Navigation**: Slide transitions between screens
- **Modal Presentation**: Fade and slide up animations
- **Tab Switching**: Smooth content transitions
- **Pull-to-Refresh**: Native spring animations

### Accessibility Features

#### Visual Accessibility

- **High Contrast**: Alternative color schemes
- **Font Scaling**: Support for system font size preferences
- **Color Independence**: Icons and shapes for status indication
- **Focus Indicators**: Clear visual focus states

#### Motor Accessibility

- **Large Touch Targets**: Minimum 44pt interactive elements
- **Gesture Alternatives**: Button alternatives for swipe actions
- **Voice Control**: Compatible with system voice commands
- **Switch Control**: Support for external switch devices

#### Cognitive Accessibility

- **Clear Navigation**: Consistent navigation patterns
- **Error Prevention**: Validation before submission
- **Undo Actions**: Ability to reverse critical actions
- **Progress Indicators**: Clear task completion status
