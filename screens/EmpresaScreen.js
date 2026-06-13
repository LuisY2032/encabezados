import { View, Text, TextInput, ScrollView } from 'react-native';

export default function EmpresaScreen() {
  return (
    <ScrollView style={{ padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Empresa Formadora
      </Text>

      <Text>Nombre de la Empresa</Text>
      <TextInput style={styles.input} />

      <Text>Dirección</Text>
      <TextInput style={styles.input} />

      <Text>Teléfono</Text>
      <TextInput style={styles.input} />

      <Text>Tutor Empresarial</Text>
      <TextInput style={styles.input} />

      <Text>Horas de Formación</Text>
      <TextInput style={styles.input} />

    </ScrollView>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    marginBottom: 15,
    padding: 10,
    borderRadius: 8
  }
};