import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Mauricio Aucapiña</Text>
      <Button
        title="Clases"
        onPress={() => Alert.alert('CLASES', 'Tienes clases a la una')}
      />
      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividad', 'Ir a hacer paser a tu perro')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recuerda', 'Recuerda Hacer el deber de Mate')}
      />
    </View>
  );
}