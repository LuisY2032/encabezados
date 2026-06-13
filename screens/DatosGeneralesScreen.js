import { View, Text, TextInput, ScrollView, TouchableOpacity, useColorScheme, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function DatosGeneralesScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === 'dark';
  const styles = createStyles(dark);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.titulo}>Datos del Estudiante</Text>

      <Text style={styles.label}>Nombre Completo</Text>
      <TextInput style={styles.input} placeholder="Ej. Juan Pérez" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Cédula / Identificación</Text>
      <TextInput style={styles.input} placeholder="Ej. 1712345678" keyboardType="numeric" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Carrera</Text>
      <TextInput style={styles.input} placeholder="Ej. Ingeniería en Sistemas" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Nivel / Semestre</Text>
      <TextInput style={styles.input} placeholder="Ej. Séptimo" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Estado Civil</Text>
      <TextInput style={styles.input} placeholder="Ej. Soltero" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Teléfono / Móvil</Text>
      <TextInput style={styles.input} placeholder="Ej. 0998765432" keyboardType="phone-pad" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Domicilio</Text>
      <TextInput style={styles.input} placeholder="Ej. Av. Amazonas y Colón" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Email Institucional</Text>
      <TextInput style={styles.input} placeholder="Ej. juan.perez@inst.edu.ec" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Tipo de Sangre</Text>
      <TextInput style={styles.input} placeholder="Ej. O+" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Contacto de Emergencia</Text>
      <TextInput style={styles.input} placeholder="Ej. María Castro (Madre)" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Teléfono de Emergencia</Text>
      <TextInput style={styles.input} placeholder="Ej. 022345678" keyboardType="phone-pad" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <TouchableOpacity style={styles.botonPrimario} onPress={() => router.push('/ActividadesScreen')}>
        <Text style={styles.botonPrimarioTexto}>Siguiente: Datos Académicos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Los estilos se comparten al final o se replican en cada archivo

const createStyles = (dark) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: dark ? '#111827' : '#F9FAFB',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: dark ? '#FFFFFF' : '#111827',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    color: dark ? '#D1D5DB' : '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: dark ? '#4B5563' : '#D1D5DB',
    backgroundColor: dark ? '#1F2937' : '#FFFFFF',
    color: dark ? '#FFFFFF' : '#111827',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  botonPrimario: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  botonPrimarioTexto: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  botonSecundario: {
    borderWidth: 1,
    borderColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  botonSecundarioTexto: (dark) => ({
    color: dark ? '#60A5FA' : '#2563EB',
    fontWeight: '600',
    fontSize: 16,
  }),
});