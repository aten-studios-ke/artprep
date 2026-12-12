
import { View, Text, Pressable, StyleSheet } from "react-native";
import { colors, radius } from "@/constants/theme";

export type Script = {
  id: string;
  name: string;
  uri: string;
  mimeType?: string;
  format: string;
  dateAdded: number;
  lastOpened?: number;
};

type ScriptCardProps = {
  script: Script;
  onPress: () => void;
};

export default function ScriptCard({
  script,
  onPress,
}: ScriptCardProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.fileIcon}>
        <Text style={styles.fileIconText}>
          {script.format}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {script.name}
        </Text>

        <Text style={styles.meta}>
          {script.format} ·{" "}
          {script.lastOpened
            ? "Previously opened"
            : "Recently added"}
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 12,
    marginBottom: 9,
  },
  fileIcon: {
    width: 43,
    height: 48,
    backgroundColor: "#222B32",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  fileIconText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "bold",
  },
  info: {
    flex: 1,
    marginLeft: 13,
  },
  name: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  meta: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 5,
  },
  arrow: {
    color: colors.textSecondary,
    fontSize: 24,
    paddingHorizontal: 8,
  },
});
