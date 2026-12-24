import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";
import AuthScreen from "@/components/auth/AuthScreen";
import { authStyles } from "@/styles/auth";
import { colors } from "@/constants/theme";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert("Missing information", "Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak password",
        "Your password must be at least 8 characters long."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Your passwords do not match.");
      return;
    }

    Alert.alert(
      "Registration ready",
      "Your details are valid. Account creation will be available once authentication is connected."
    );
  };

  return (
    <AuthScreen>
      <View style={authStyles.wrapper}>
        <View style={authStyles.card}>
          <Text style={authStyles.title}>Create your account</Text>
          <Text style={authStyles.description}>
            Get your art department organised from prep to production.
          </Text>

          <View style={authStyles.field}>
            <Text style={authStyles.label}>Full name</Text>
            <TextInput
              style={authStyles.input}
              placeholder="Enter your full name"
              placeholderTextColor={colors.placeholder}
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />
          </View>

          <View style={authStyles.field}>
            <Text style={authStyles.label}>Email address</Text>
            <TextInput
              style={authStyles.input}
              placeholder="you@example.com"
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
                placeholder="Create a password"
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

          <View style={authStyles.field}>
            <Text style={authStyles.label}>Confirm password</Text>
            <View style={authStyles.passwordContainer}>
              <TextInput
                style={authStyles.passwordInput}
                placeholder="Confirm your password"
                placeholderTextColor={colors.placeholder}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />
              <Pressable
                onPress={() => setShowConfirmPassword((prev) => !prev)}
              >
                <Text style={authStyles.showPassword}>
                  {showConfirmPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.passwordHint}>
            Use at least 8 characters for your password.
          </Text>

          <Pressable style={authStyles.primaryButton} onPress={handleRegister}>
            <Text style={authStyles.primaryButtonText}>Create Account</Text>
          </Pressable>

          <View style={styles.loginPrompt}>
            <Text style={styles.loginText}>Already have an account?</Text>
            <Link href="/login" style={authStyles.link}>
              Log in
            </Link>
          </View>

          <Text style={styles.terms}>
            By creating an account, you agree to our Terms of Service and
            Privacy Policy.
          </Text>
        </View>
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  passwordHint: {
    color: colors.subtleText,
    fontSize: 11,
    marginBottom: 24,
  },
  loginPrompt: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    gap: 5,
  },
  loginText: {
    color: colors.textMuted,
    fontSize: 13,
  },
  terms: {
    color: colors.subtleText,
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 24,
  },
});
