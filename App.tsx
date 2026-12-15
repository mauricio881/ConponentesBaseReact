import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Deberes', 'Aquí estarán tus Cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Animes', 'Aquí estarán tus Animes')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('USuario', 'Aquí estará tus Usuarios')} />
    </View>
  );
}