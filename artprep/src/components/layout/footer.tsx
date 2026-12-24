
import { View, Text, StyleSheet } from "react-native";
import { colors } from "@/constants/theme";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>© 2026 Art Prep</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    height: 45,
    backgroundColor: colors.border,
    justifyContent: "center",
    alignItems: "center",
  },

  footerText: {
    color: colors.white,
    fontSize: 12,
  },
});
