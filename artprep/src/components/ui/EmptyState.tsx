
import { View, Text, StyleSheet } from "react-native";
import { colors } from "@/constants/theme";
import Button from "./Button";

type EmptyStateProps = {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
};

export default function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
}: EmptyStateProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.description}>
                {description}
            </Text>

            {actionLabel && onAction ? (
                <Button
                    title={actionLabel}
                    onPress={onAction}
                    size="small"
                />
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 28,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surface,
        borderRadius: 8,
    },
    title: {
        color: colors.text,
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 8,
    },
    description: {
        color: colors.textMuted,
        fontSize: 12,
        textAlign: "center",
        lineHeight: 19,
        marginBottom: 16,
    },
});
