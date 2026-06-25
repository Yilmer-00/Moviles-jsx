import { view, text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  return (
    <view style={styles.container}>
      <text style={styles.title}>iniciar sesión</text>
      <Button
        title="Ingresar (simular login)"
        onPress={() => router.replace("/home")}
      />
      <Button title="ir a registro" onPress={() => router.push("/register")} />
    </view>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});