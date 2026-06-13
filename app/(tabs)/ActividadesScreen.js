import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StyleSheet,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

export default function ActividadesScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === "dark";
  const styles = createStyles(dark);

  const { datosPantalla1 } = useLocalSearchParams();

  const [form, setForm] = useState({
    periodo_academico: "",
    horas_formacion: "",
    nucleo_estructurante: "",
    tutor_academico: "",
    fecha_inicio_practica: "",
    fecha_fin_practica: "",
  });

  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    let erroresActuales = {};
    const regexNumeros = /^[0-9]+$/;

    const regexFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

    if (!form.periodo_academico.trim())
      erroresActuales.periodo_academico =
        "El período académico es obligatorio.";

    if (!form.horas_formacion.trim()) {
      erroresActuales.horas_formacion =
        "Las horas de formación son obligatorias.";
    } else if (!regexNumeros.test(form.horas_formacion)) {
      erroresActuales.horas_formacion = "Este campo debe ser un número entero.";
    }

    if (!form.nucleo_estructurante.trim())
      erroresActuales.nucleo_estructurante =
        "El núcleo estructurante es obligatorio.";
    if (!form.tutor_academico.trim())
      erroresActuales.tutor_academico = "El tutor académico es obligatorio.";

    if (
      form.fecha_inicio_practica.trim() &&
      !regexFecha.test(form.fecha_inicio_practica)
    ) {
      erroresActuales.fecha_inicio_practica =
        "Formato inválido. Use DD/MM/AAAA (Ej: 14/05/2026).";
    }
    if (
      form.fecha_fin_practica.trim() &&
      !regexFecha.test(form.fecha_fin_practica)
    ) {
      erroresActuales.fecha_fin_practica =
        "Formato inválido. Use DD/MM/AAAA (Ej: 20/08/2026).";
    }

    setErrores(erroresActuales);
    return Object.keys(erroresActuales).length === 0;
  };

  const manejarSiguiente = () => {
    if (validarFormulario()) {
      router.push({
        pathname: "/EmpresaScreen",
        params: {
          datosPantalla1: datosPantalla1,
          datosPantalla2: JSON.stringify(form),
        },
      });
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.titulo}>Datos Académicos</Text>

      <Text style={styles.label}>Período / Ciclo Académico *</Text>
      <TextInput
        style={styles.input}
        value={form.periodo_academico}
        onChangeText={(text) => setForm({ ...form, periodo_academico: text })}
        placeholder="Ej. 2026-2026"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.periodo_academico && (
        <Text style={styles.errorTexto}>{errores.periodo_academico}</Text>
      )}

      <Text style={styles.label}>Horas de Formación Práctica *</Text>
      <TextInput
        style={styles.input}
        value={form.horas_formacion}
        onChangeText={(text) => setForm({ ...form, horas_formacion: text })}
        placeholder="Ej. 240"
        keyboardType="numeric"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.horas_formacion && (
        <Text style={styles.errorTexto}>{errores.horas_formacion}</Text>
      )}

      <Text style={styles.label}>Núcleo Estructurante *</Text>
      <TextInput
        style={styles.input}
        value={form.nucleo_estructurante}
        onChangeText={(text) =>
          setForm({ ...form, nucleo_estructurante: text })
        }
        placeholder="Ej. Desarrollo de Software Avanzado"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.nucleo_estructurante && (
        <Text style={styles.errorTexto}>{errores.nucleo_estructurante}</Text>
      )}

      <Text style={styles.label}>Tutor(a) Académico *</Text>
      <TextInput
        style={styles.input}
        value={form.tutor_academico}
        onChangeText={(text) => setForm({ ...form, tutor_academico: text })}
        placeholder="Ej. Ing. Carlos Andrade"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.tutor_academico && (
        <Text style={styles.errorTexto}>{errores.tutor_academico}</Text>
      )}

      <Text style={styles.label}>Fecha Inicio Fase Práctica (DD/MM/AAAA)</Text>
      <TextInput
        style={styles.input}
        value={form.fecha_inicio_practica}
        onChangeText={(text) =>
          setForm({ ...form, fecha_inicio_practica: text })
        }
        placeholder="Ej. 15/06/2026"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.fecha_inicio_practica && (
        <Text style={styles.errorTexto}>{errores.fecha_inicio_practica}</Text>
      )}

      <Text style={styles.label}>Fecha Fin Fase Práctica (DD/MM/AAAA)</Text>
      <TextInput
        style={styles.input}
        value={form.fecha_fin_practica}
        onChangeText={(text) => setForm({ ...form, fecha_fin_practica: text })}
        placeholder="Ej. 30/09/2026"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.fecha_fin_practica && (
        <Text style={styles.errorTexto}>{errores.fecha_fin_practica}</Text>
      )}

      <TouchableOpacity style={styles.botonPrimario} onPress={manejarSiguiente}>
        <Text style={styles.botonPrimarioTexto}>
          Siguiente: Datos de la Empresa
        </Text>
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
