import {view, Text, Button, StyleSheet} from 'react-native';
import {useRouter} from 'expo-router';

export default function RegisterScreen() {
    const router = useRouter();
    return(
        <view style={styles.container}>
            <Text style={styles.title}>Registro</Text>
            <Button title="Volver al login" onPress={()=> router.back()}/>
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
