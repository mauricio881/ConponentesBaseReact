import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="Holaaa"
        onPress={() => Alert.alert('¡Hola :V!', 'Bienvenido a mi aplicación67')}
      />
    </View>
  );
}