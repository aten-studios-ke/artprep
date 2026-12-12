
import { Pressable, Text, StyleSheet } from "react-native";
import { colors, radius } from "@/constants/theme";

type UploadScriptCardProps = {
  onPress: () => void;
};

export default function UploadScriptCard({
  onPress,
}: UploadScriptCardProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Text style={styles.icon}>↑</Text>

      <Text style={styles.title}>
        Upload a Script
      </Text>

      <Text style={styles.description}>
        Select a PDF, DOCX or TXT file from your device.
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 145,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: "dashed",
    backgroundColor: "#111A20",
    borderRadius: radius.lg,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  icon: {
    color: colors.primary,
    fontSize: 30,
    marginBottom: 5,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  description: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },
});
