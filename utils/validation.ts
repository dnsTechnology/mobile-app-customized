// Validation utility functions

export const validateEmail = (email: string): string | undefined => {
  if (!email) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }

  return undefined;
};

export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long";
  }

  return undefined;
};

export const validateRequired = (
  value: string,
  fieldName: string
): string | undefined => {
  if (!value || value.trim().length === 0) {
    return `${fieldName} is required`;
  }

  return undefined;
};

export const validatePhone = (phone: string): string | undefined => {
  if (!phone) {
    return "Phone number is required";
  }

  // Remove all non-digit characters
  const cleanPhone = phone.replace(/\D/g, "");

  if (cleanPhone.length < 10) {
    return "Please enter a valid phone number";
  }

  return undefined;
};

export const validateMinLength = (
  value: string,
  minLength: number,
  fieldName: string
): string | undefined => {
  if (!value) {
    return `${fieldName} is required`;
  }

  if (value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`;
  }

  return undefined;
};

export const validateMaxLength = (
  value: string,
  maxLength: number,
  fieldName: string
): string | undefined => {
  if (value && value.length > maxLength) {
    return `${fieldName} must be no more than ${maxLength} characters long`;
  }

  return undefined;
};

export const validateNumeric = (
  value: string,
  fieldName: string
): string | undefined => {
  if (!value) {
    return `${fieldName} is required`;
  }

  if (isNaN(Number(value))) {
    return `${fieldName} must be a valid number`;
  }

  return undefined;
};

export const validatePositiveNumber = (
  value: string,
  fieldName: string
): string | undefined => {
  const numericError = validateNumeric(value, fieldName);
  if (numericError) {
    return numericError;
  }

  if (Number(value) <= 0) {
    return `${fieldName} must be greater than 0`;
  }

  return undefined;
};

// Form validation helper
export const validateForm = <T extends Record<string, any>>(
  data: T,
  rules: Record<keyof T, (value: any) => string | undefined>
): Record<keyof T, string | undefined> => {
  const errors: Record<keyof T, string | undefined> = {} as Record<
    keyof T,
    string | undefined
  >;

  Object.keys(rules).forEach((key) => {
    const rule = rules[key as keyof T];
    const value = data[key as keyof T];
    errors[key as keyof T] = rule(value);
  });

  return errors;
};

// Check if form has any errors
export const hasFormErrors = <T extends Record<string, any>>(
  errors: Record<keyof T, string | undefined>
): boolean => {
  return Object.values(errors).some((error) => error !== undefined);
};
