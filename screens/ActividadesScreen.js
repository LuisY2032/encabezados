import { Text, TextInput, ScrollView, useColorScheme, StyleSheet } from 'react-native';

export default function ActividadesScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === 'dark';
  const styles = createStyles(dark);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>Actividades de la Práctica</Text>

      <Text style={styles.label}>Actividad Realizada</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={4}
        placeholder="Describe la actividad realizada..."
        placeholderTextColor={dark ? '#888' : '#aaa'}
        textAlignVertical="top"
      />

      <Text style={styles.label}>Objetivo</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={4}
        placeholder="Describe el objetivo..."
        placeholderTextColor={dark ? '#888' : '#aaa'}
        textAlignVertical="top"
      />

      <Text style={styles.label}>Observaciones</Text>
      <TextInput
        style={styles.textArea}
        multiline
        numberOfLines={4}
        placeholder="Escribe tus observaciones..."
        placeholderTextColor={dark ? '#888' : '#aaa'}
        textAlignVertical="top"
      />

    </ScrollView>
  );
}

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
  textArea: {
    borderWidth: 1,
    borderColor: dark ? '#4B5563' : '#D1D5DB',
    backgroundColor: dark ? '#1F2937' : '#FFFFFF',
    color: dark ? '#FFFFFF' : '#111827',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
    height: 120,
  },
});