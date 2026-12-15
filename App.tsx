import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Nombre de tu Institución Educativa</Text>
      <Text>Bienvenido a nuestra aplicación oficial</Text>
      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Aquí encontrarás nuestras carreras y programas')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Consulta aquí tus horarios de clase y atención')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con nosotros al correo o teléfono institucional')}
      />
    </View>
  );
}