
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>
        © 2026 Aten Studios
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    height: 45,
    backgroundColor: "#333333",
    justifyContent: "center",
    alignItems: "center",
  },

  footerText: {
    color: "#FFFFFF",
    fontSize: 12,
  },
});
