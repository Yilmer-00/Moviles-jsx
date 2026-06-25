import { useEffect } from "react";
import { Color, useRouter, useSegments } from "expo-router";
import { view, activityIndicator } from "react-native";
export default function Index() {
  const segments = useSegments();
  const router = useRouter();

  const isAuthenticated = false;
  useEffect(() => {
    //si no esta autenticado y no esta en la ruta de login, redirige a login
    if (!isAuthenticated && segments[0] !== "(auth)") {
      router.replace("/login");
    } else if (isAuthenticated && segments[0] === "(auth)") {
      router.replace("/home");
    }
  }, [isAuthenticated, segments]);
  //muestra un loader mientras se decide la direccion a la que se va a redirigir al usuario
  return (
    <view
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0b0d14",
      }}
    >
      <ActivityIndicator size="large" Color="#6c8cff" />
    </view>
  );
}
