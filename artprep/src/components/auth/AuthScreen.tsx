import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Footer from "@/components/layout/footer";
import { colors } from "@/constants/theme";

type AuthScreenProps = {
  children: React.ReactNode;
};

export default function AuthScreen({ children }: AuthScreenProps) {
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
          <View style={styles.header}>
            <Text style={styles.logo}>Art Prep</Text>
            <Link href="/" style={styles.backLink}>
              Back to Home
            </Link>
          </View>
          {children}
        </ScrollView>
        <Footer />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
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
    color: colors.white,
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  backLink: {
    color: colors.white,
    fontSize: 16,
    textDecorationLine: "none",
  },
});
