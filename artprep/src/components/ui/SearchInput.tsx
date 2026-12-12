
import { View, TextInput, StyleSheet } from "react-native";
import { colors, radius } from "@/constants/theme";

type SearchInputProps = {
    value: string;
    onChangeText: (value: string) => void;
    placeholder?: string;
};

export default function SearchInput({
    value,
    onChangeText,
    placeholder = "Search...",
}: SearchInputProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>⌕</Text>

            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor={colors.textMuted}
                value={value}
                onChangeText={onChangeText}
                autoCorrect={false}
            />
        </View>
    );
}

import { Text } from "react-native";

const styles = StyleSheet.create({
    container: {
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingHorizontal: 12,
    },
    icon: {
        color: colors.textSecondary,
        fontSize: 22,
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: colors.text,
        fontSize: 13,
        // outlineStyle: "none",
    },
});
