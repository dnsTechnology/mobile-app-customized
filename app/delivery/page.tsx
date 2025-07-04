import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const onSubmit = (data: LoginForm) => {
    console.log("Login data:", data);
    if (rememberMe) {
      // Optionally store credentials using SecureStore
    }
    // TODO: Call login API
  };

  const handleFingerprintLogin = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const supported =
      await LocalAuthentication.supportedAuthenticationTypesAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || supported.length === 0 || !isEnrolled) {
      Alert.alert("Biometric not available", "Enable fingerprint or face ID");
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login with fingerprint",
    });

    if (result.success) {
      Alert.alert("Success", "Authenticated via fingerprint");
      // TODO: Handle auto-login here
    } else {
      Alert.alert("Failed", "Fingerprint login failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Email Field */}
      <Text style={styles.label}>Email</Text>
      <Controller
        control={control}
        name="email"
        rules={{ required: "Email is required" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#94a3b8"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      {/* Password Field */}
      <Text style={styles.label}>Password</Text>
      <Controller
        control={control}
        name="password"
        rules={{ required: "Password is required" }}
        render={({ field: { onChange, value } }) => (
          <View style={styles.passwordWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              placeholderTextColor="#94a3b8"
              value={value}
              onChangeText={onChange}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color="#64748b"
              />
            </TouchableOpacity>
          </View>
        )}
      />
      {errors.password && (
        <Text style={styles.error}>{errors.password.message}</Text>
      )}

      {/* Remember Me */}
      <View style={styles.rememberMeContainer}>
        <Switch
          value={rememberMe}
          onValueChange={(val) => setRememberMe(val)}
        />
        <Text style={styles.rememberMeText}>Remember Me</Text>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Fingerprint Button */}
      <TouchableOpacity
        style={styles.fingerprintButton}
        onPress={handleFingerprintLogin}
      >
        <MaterialCommunityIcons name="fingerprint" size={28} color="#2563eb" />
        <Text style={styles.fingerprintText}>Login with Fingerprint</Text>
      </TouchableOpacity>

      {/* Register Link */}
      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Don’t have an account?</Text>
        <TouchableOpacity onPress={() => console.log("Navigate to register")}>
          <Text style={styles.registerLink}> Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 24,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 2,
    padding: 12,
    color: "#0f172a",
    marginBottom: 12,
  },
  passwordWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  eyeIcon: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  error: {
    color: "#dc2626",
    marginBottom: 2,
    fontSize: 14,
  },
  rememberMeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  rememberMeText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#334155",
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 2,
    marginTop: 4,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    textAlign: "center",
  },
  fingerprintButton: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  fingerprintText: {
    marginLeft: 8,
    color: "#2563eb",
    fontWeight: "600",
    fontSize: 16,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  registerText: {
    color: "#334155",
    fontSize: 14,
  },
  registerLink: {
    color: "#2563eb",
    fontWeight: "600",
    fontSize: 14,
  },
});
