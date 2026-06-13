import { View, Text, TextInput, ScrollView, TouchableOpacity, useColorScheme, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ActividadesScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === 'dark';
  const styles = createStyles(dark);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.titulo}>Datos Académicos</Text>

      <Text style={styles.label}>Período / Ciclo Académico</Text>
      <TextInput style={styles.input} placeholder="Ej. 2026-2026" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Horas de Formación Práctica</Text>
      <TextInput style={styles.input} placeholder="Ej. 240" keyboardType="numeric" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Núcleo Estructurante</Text>
      <TextInput style={styles.input} placeholder="Ej. Desarrollo de Software Avanzado" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Tutor(a) Académico</Text>
      <TextInput style={styles.input} placeholder="Ej. Ing. Carlos Andrade" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Fecha Inicio Fase Práctica</Text>
      <TextInput style={styles.input} placeholder="Ej. DD/MM/AAAA" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <Text style={styles.label}>Fecha Fin Fase Práctica</Text>
      <TextInput style={styles.input} placeholder="Ej. DD/MM/AAAA" placeholderTextColor={dark ? '#888' : '#aaa'} />

      <TouchableOpacity style={styles.botonPrimario} onPress={() => router.push('/EmpresaScreen')}>
        <Text style={styles.botonPrimarioTexto}>Siguiente: Datos de la Empresa</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSecundario} onPress={() => router.back()}>
        <Text style={dark ? styles.botonSecundarioTextoDark : styles.botonSecundarioTextoLight}>Atrás</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (dark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: dark ? '#111827' : '#F9FAFB',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40, // Espacio extra abajo para que respire el scroll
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
    marginBottom: 6,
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
    marginTop: 10,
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
  botonSecundarioTextoLight: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 16,
  },
  botonSecundarioTextoDark: {
    color: '#60A5FA',
    fontWeight: '600',
    fontSize: 16,
  },
});