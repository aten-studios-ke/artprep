
import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import Footer from "@/components/layout/footer";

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
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* HEADER */}
                    <View style={styles.header}>
                        <Text style={styles.logo}>ART PREP</Text>
                        <Link href="/" style={styles.homeLink}>
                            Back to Home
                        </Link>
                    </View>

                    {/* REGISTER CARD */}
                    <View style={styles.registerWrapper}>
                        <View style={styles.registerCard}>
                            <Text style={styles.title}>Create your account</Text>
                            <Text style={styles.subtitle}>
                                Get your art department organised from prep to production.
                            </Text>

                            {/* FULL NAME */}
                            <Text style={styles.label}>Full name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your full name"
                                placeholderTextColor="#999"
                                value={fullName}
                                onChangeText={setFullName}
                                autoCapitalize="words"
                            />

                            {/* EMAIL */}
                            <Text style={styles.label}>Email address</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="you@example.com"
                                placeholderTextColor="#999"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />

                            {/* PASSWORD */}
                            <Text style={styles.label}>Password</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Create a password"
                                    placeholderTextColor="#999"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                />
                                <Pressable onPress={() => setShowPassword(!showPassword)}>
                                    <Text style={styles.showPassword}>
                                        {showPassword ? "Hide" : "Show"}
                                    </Text>
                                </Pressable>
                            </View>

                            {/* CONFIRM PASSWORD */}
                            <Text style={styles.label}>Confirm password</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Confirm your password"
                                    placeholderTextColor="#999"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                />
                                <Pressable
                                    onPress={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                >
                                    <Text style={styles.showPassword}>
                                        {showConfirmPassword ? "Hide" : "Show"}
                                    </Text>
                                </Pressable>
                            </View>

                            <Text style={styles.passwordHint}>
                                Use at least 8 characters for your password.
                            </Text>

                            {/* CREATE ACCOUNT */}
                            <Pressable
                                style={styles.registerButton}
                                onPress={handleRegister}
                            >
                                <Text style={styles.registerButtonText}>
                                    Create Account
                                </Text>
                            </Pressable>

                            {/* LOGIN LINK */}
                            <View style={styles.loginPrompt}>
                                <Text style={styles.loginText}>
                                    Already have an account?
                                </Text>
                                <Link href="/login" style={styles.loginLink}>
                                    Log in
                                </Link>
                            </View>

                            <Text style={styles.terms}>
                                By creating an account, you agree to our Terms of Service
                                and Privacy Policy.
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                {/* FOOTER */}
                <Footer />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0b0b0b",
    },
    keyboardContainer: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        width: "100%",
        paddingHorizontal: 30,
        paddingVertical: 22,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    logo: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "bold",
        letterSpacing: 2,
    },
    homeLink: {
        color: "#BBBBBB",
        fontSize: 13,
    },
    registerWrapper: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 40,
    },
    registerCard: {
        width: "100%",
        maxWidth: 480,
        backgroundColor: "#FFFFFF",
        borderRadius: 50,
        padding: 32,
        borderWidth: 1,
        borderColor: "#E5E5E5",
    },
    title: {
        fontSize: 27,
        fontWeight: "bold",
        color: "#111111",
        marginBottom: 8,
    },
    subtitle: {
        color: "#777777",
        fontSize: 14,
        lineHeight: 21,
        marginBottom: 28,
    },
    label: {
        color: "#222222",
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 8,
    },
    input: {
        height: 48,
        backgroundColor: "#F5F5F5",
        borderWidth: 1,
        borderColor: "#DDDDDD",
        borderRadius: 20,
        paddingHorizontal: 14,
        fontSize: 14,
        color: "#111111",
        marginBottom: 20,
    },
    passwordContainer: {
        height: 48,
        backgroundColor: "#F5F5F5",
        borderWidth: 1,
        borderColor: "#DDDDDD",
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        marginBottom: 8,
    },
    passwordInput: {
        flex: 1,
        fontSize: 14,
        color: "#111111",
        // outlineStyle: "none",
    },
    showPassword: {
        color: "#168BCB",
        fontSize: 13,
        fontWeight: "600",
    },
    passwordHint: {
        color: "#888888",
        fontSize: 11,
        marginBottom: 24,
    },
    registerButton: {
        height: 49,
        backgroundColor: "#168BCB",
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    registerButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
    },
    loginPrompt: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 24,
        gap: 5,
    },
    loginText: {
        color: "#777777",
        fontSize: 13,
    },
    loginLink: {
        color: "#168BCB",
        fontSize: 13,
        fontWeight: "600",
    },
    terms: {
        color: "#999999",
        fontSize: 11,
        lineHeight: 17,
        textAlign: "center",
        marginTop: 24,
    },
});
