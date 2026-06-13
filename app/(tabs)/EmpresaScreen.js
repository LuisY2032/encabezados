import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StyleSheet,
  Alert,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

export default function EmpresaScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === "dark";
  const styles = createStyles(dark);

  const { datosPantalla1, datosPantalla2 } = useLocalSearchParams();

  const [form, setForm] = useState({
    empresa_formadora: "",
    direccion_empresa: "",
    tutor_empresarial: "",
  });

  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    let erroresActuales = {};

    if (!form.empresa_formadora.trim())
      erroresActuales.empresa_formadora =
        "La empresa formadora es obligatoria.";
    if (!form.tutor_empresarial.trim())
      erroresActuales.tutor_empresarial =
        "El tutor empresarial es obligatorio.";

    setErrores(erroresActuales);
    return Object.keys(erroresActuales).length === 0;
  };

  const guardarTodo = () => {
    if (validarFormulario()) {
      const formularioCompleto = {
        ...JSON.parse(datosPantalla1 || "{}"),
        ...JSON.parse(datosPantalla2 || "{}"),
        ...form,
      };

      console.log("JSON LISTO PARA ENVIAR A LARAVEL:", formularioCompleto);
      Alert.alert(
        "¡Éxito!",
        "Validaciones correctas. Datos agrupados con éxito.",
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.titulo}>Datos de la Empresa</Text>

      <Text style={styles.label}>Empresa Formadora *</Text>
      <TextInput
        style={styles.input}
        value={form.empresa_formadora}
        onChangeText={(text) => setForm({ ...form, empresa_formadora: text })}
        placeholder="Ej. TechSolutions S.A."
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.empresa_formadora && (
        <Text style={styles.errorTexto}>{errores.empresa_formadora}</Text>
      )}

      <Text style={styles.label}>Dirección de la Empresa</Text>
      <TextInput
        style={styles.input}
        value={form.direccion_empresa}
        onChangeText={(text) => setForm({ ...form, direccion_empresa: text })}
        placeholder="Ej. Av. 10 de Agosto N32"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />

      <Text style={styles.label}>Tutor(a) Empresarial *</Text>
      <TextInput
        style={styles.input}
        value={form.tutor_empresarial}
        onChangeText={(text) => setForm({ ...form, tutor_empresarial: text })}
        placeholder="Ej. Lcda. Elena Rostova"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.tutor_empresarial && (
        <Text style={styles.errorTexto}>{errores.tutor_empresarial}</Text>
      )}

      <TouchableOpacity style={styles.botonPrimario} onPress={guardarTodo}>
        <Text style={styles.botonPrimarioTexto}>Guardar Todo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => router.back()}
      >
        <Text
          style={
            dark
              ? styles.botonSecundarioTextoDark
              : styles.botonSecundarioTextoLight
          }
        >
          Atrás
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (dark) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: dark ? "#111827" : "#F9FAFB",
    },
    contentContainer: {
      padding: 20,
      paddingBottom: 40,
    },
    titulo: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 24,
      color: dark ? "#FFFFFF" : "#111827",
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 6,
      color: dark ? "#D1D5DB" : "#374151",
    },
    input: {
      borderWidth: 1,
      borderColor: dark ? "#4B5563" : "#D1D5DB",
      backgroundColor: dark ? "#1F2937" : "#FFFFFF",
      color: dark ? "#FFFFFF" : "#111827",
      padding: 12,
      borderRadius: 12,
      marginBottom: 16,
      fontSize: 16,
    },
    errorTexto: {
      color: "#EF4444",
      fontSize: 13,
      fontWeight: "500",
      marginTop: -12,
      marginBottom: 16,
    },
    botonPrimario: {
      backgroundColor: "#2563EB",
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      marginTop: 10,
      marginBottom: 12,
    },
    botonPrimarioTexto: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: 16,
    },
    botonSecundario: {
      borderWidth: 1,
      borderColor: "#2563EB",
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      marginBottom: 24,
    },
    botonSecundarioTextoLight: {
      color: "#2563EB",
      fontWeight: "600",
      fontSize: 16,
    },
    botonSecundarioTextoDark: {
      color: "#60A5FA",
      fontWeight: "600",
      fontSize: 16,
    },
  });
