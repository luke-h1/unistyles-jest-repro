import { Text, View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export const ThemeUsageComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unistyles repro</Text>
      <View style={styles.codeBlock}>
        <Text style={styles.code}>
          const message = "Hello world";{"\n"}
          console.log(message);
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create((theme) => ({
  container: {
    padding: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
    opacity: 0.8,
  },
  codeBlock: {
    backgroundColor: theme.colors.accent,
    padding: 16,
    borderRadius: 8,
    width: "100%",
  },
  code: {
    fontFamily: "monospace",
    fontSize: 14,
  },
}));
