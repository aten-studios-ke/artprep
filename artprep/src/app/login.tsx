import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";
import AuthScreen from "@/components/auth/AuthScreen";
import { authStyles } from "@/styles/auth";
import { colors } from "@/constants/theme";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert(
        "Missing information",
        "Please enter your email and password."
      );
      return;
    }

    Alert.alert(
      "Authentication not connected",
      "We'll connect your account next."
    );
  };

  return (
    <AuthScreen>
      <View style={authStyles.wrapper}>
        <View style={authStyles.card}>
          <Text style={authStyles.title}>Welcome Back</Text>
          <Text style={authStyles.description}>
            Sign in to your Art Prep account
          </Text>

          <View style={authStyles.field}>
            <Text style={authStyles.label}>Email Address</Text>
            <TextInput
              style={authStyles.input}
              placeholder="Enter your email"
              placeholderTextColor={colors.placeholder}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={authStyles.field}>
            <Text style={authStyles.label}>Password</Text>
            <View style={authStyles.passwordContainer}>
              <TextInput
                style={authStyles.passwordInput}
                placeholder="Enter your password"
                placeholderTextColor={colors.placeholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <Pressable onPress={() => setShowPassword((prev) => !prev)}>
                <Text style={authStyles.showPassword}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.forgotContainer}>
            <Text style={styles.forgotPassword}>Forgot password?</Text>
          </View>

          <Pressable style={authStyles.primaryButton} onPress={handleLogin}>
            <Text style={authStyles.primaryButtonText}>Log In</Text>
          </Pressable>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
            <View style={styles.divider} />
          </View>

          <Pressable style={styles.googleButton}>
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </Pressable>

          <View style={styles.signupContainer}>
            <Text style={authStyles.muted}>Don&apos;t have an account?</Text>
            <Link href="/register" style={authStyles.link}>
              Sign up
            </Link>
          </View>
        </View>
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  forgotContainer: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 25,
  },
  forgotPassword: {
    color: colors.primary,
    fontSize: 14,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
    gap: 12,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.inputBorder,
  },
  dividerText: {
    color: colors.subtleText,
    fontSize: 10,
    fontWeight: "bold",
  },
  googleButton: {
    height: 49,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  googleButtonText: {
    color: colors.textLabel,
    fontSize: 14,
    fontWeight: "600",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 24,
  },
});
