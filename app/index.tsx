import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme/Themeprovider";

export default function HomeScreen() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Welcome to Suna 🚀
      </Text>
      <Text style={[styles.subtitle, { color: theme.text }]}>
        Using Poppins font!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontFamily: "PoppinsBold" },
  subtitle: { fontSize: 16, fontFamily: "PoppinsRegular" },
});
