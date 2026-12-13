
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { useState } from "react";
import Footer from "@/components/layout/footer";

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
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.logo}>Art Prep</Text>

            <Link href="/" style={styles.backLink}>
              Back to Home
            </Link>
          </View>

          {/* LOGIN WRAPPER */}
          <View style={styles.loginWrapper}>

            {/* LOGIN CARD */}
            <View style={styles.loginCard}>

              <Text style={styles.heading}>
                Welcome Back
              </Text>

              <Text style={styles.description}>
                Sign in to your Art Prep account
              </Text>

              {/* EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Email Address
                </Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#999999"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* PASSWORD */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Password
                </Text>

                <View style={styles.passwordContainer}>
                  <TextInput
                    style={styles.passwordInput}
                    placeholder="Enter your password"
                    placeholderTextColor="#999999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />

                  <Pressable
                    onPress={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    <Text style={styles.showPassword}>
                      {showPassword ? "Hide" : "Show"}
                    </Text>
                  </Pressable>
                </View>
              </View>

              {/* FORGOT PASSWORD */}
              <Pressable style={styles.forgotContainer}>
                <Text style={styles.forgotPassword}>
                  Forgot password?
                </Text>
              </Pressable>

              {/* LOGIN BUTTON */}
              <Pressable
                style={styles.loginButton}
                onPress={handleLogin}
              >
                <Text style={styles.loginButtonText}>
                  Log In
                </Text>
              </Pressable>

              {/* DIVIDER */}
              <View style={styles.dividerContainer}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>
                  OR CONTINUE WITH
                </Text>
                <View style={styles.divider} />
              </View>

              {/* GOOGLE LOGIN */}
              <Pressable style={styles.googleButton}>
                <Text style={styles.googleButtonText}>
                  Continue with Google
                </Text>
              </Pressable>

              {/* SIGN UP */}
              <View style={styles.signupContainer}>
                <Text style={styles.signupText}>
                  Don&apos;t have an account?
                </Text>

                <Pressable>
                  <Link href="/register" style={styles.signupLink}>
                    Sign up
                  </Link>
                </Pressable>
              </View>

            </View>
          </View>

        </ScrollView>

        <Footer />

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  // PAGE
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  // HEADER
  header: {
    width: "88%",
    maxWidth: 1010,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 35,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
  },

  backLink: {
    color: "#FFFFFF",
    fontSize: 16,
    textDecorationLine: "none",
  },

  // LOGIN WRAPPER
  loginWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 50,
  },

  // LOGIN CARD
  loginCard: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#FFFFFF",
    borderRadius: 50,
    padding: 32,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },

  heading: {
    color: "#111111",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    color: "#777777",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 35,
  },

  // INPUTS
  inputGroup: {
    marginBottom: 22,
  },

  label: {
    color: "#222222",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
  },

  input: {
    height: 54,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 20,
    paddingHorizontal: 15,
    color: "#111111",
    fontSize: 15,
  },

  passwordContainer: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 20,
    paddingHorizontal: 15,
  },

  passwordInput: {
    flex: 1,
    height: "100%",
    color: "#111111",
    fontSize: 15,
  },

  showPassword: {
    color: "#168BCB",
    fontSize: 14,
    fontWeight: "bold",
  },

  // FORGOT PASSWORD
  forgotContainer: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 25,
  },

  forgotPassword: {
    color: "#168BCB",
    fontSize: 14,
  },

  // LOGIN BUTTON
  loginButton: {
    height: 54,
    backgroundColor: "#168BCB",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  // DIVIDER
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
    gap: 12,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#DDDDDD",
  },

  dividerText: {
    color: "#888888",
    fontSize: 10,
    fontWeight: "bold",
  },

  // GOOGLE BUTTON
  googleButton: {
    height: 54,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  googleButtonText: {
    color: "#222222",
    fontSize: 15,
    fontWeight: "600",
  },

  // SIGNUP
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 28,
  },

  signupText: {
    color: "#777777",
    fontSize: 14,
  },

  signupLink: {
    color: "#168BCB",
    fontSize: 14,
    fontWeight: "bold",
  },

});
