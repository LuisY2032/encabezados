import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { useState } from "react";

export default function DatosGeneralesScreen() {
  const colorScheme = useColorScheme();
  const dark = colorScheme === "dark";
  const styles = createStyles(dark);

  // Estados para controlar los valores de los inputs
  const [form, setForm] = useState({
    nombre: "",
    cedula: "",
    carrera: "",
    nivel: "",
    estado_civil: "",
    telefono: "",
    domicilio: "",
    email_institucional: "",
    tipo_sangre: "",
    contacto_emergencia: "",
    telefono_emergencia: "",
  });

  
  const [errores, setErrores] = useState({});

  const validarFormulario = () => {
    let erroresActuales = {};
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexNumeros = /^[0-9]+$/;

    if (!form.nombre.trim())
      erroresActuales.nombre = "El nombre completo es obligatorio.";

    if (!form.cedula.trim()) {
      erroresActuales.cedula = "La cédula es obligatoria.";
    } else if (!regexNumeros.test(form.cedula) || form.cedula.length < 10) {
      erroresActuales.cedula = "La cédula debe tener 10 dígitos numéricos.";
    }

    if (!form.carrera.trim())
      erroresActuales.carrera = "La carrera es obligatoria.";
    if (!form.nivel.trim())
      erroresActuales.nivel = "El nivel/semestre es obligatorio.";

    
    if (
      form.email_institucional.trim() &&
      !regexEmail.test(form.email_institucional)
    ) {
      erroresActuales.email_institucional =
        "El formato de correo institucional no es válido.";
    }
    if (form.telefono.trim() && !regexNumeros.test(form.telefono)) {
      erroresActuales.telefono = "El teléfono debe contener solo números.";
    }
    if (
      form.telefono_emergencia.trim() &&
      !regexNumeros.test(form.telefono_emergencia)
    ) {
      erroresActuales.telefono_emergencia =
        "El teléfono de emergencia debe contener solo números.";
    }

    setErrores(erroresActuales);
    return Object.keys(erroresActuales).length === 0;
  };

  const manejarSiguiente = () => {
    if (validarFormulario()) {
      router.push({
        pathname: "/ActividadesScreen",
        params: { datosPantalla1: JSON.stringify(form) }, 
      });
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.titulo}>Datos del Estudiante</Text>

      <Text style={styles.label}>Nombre Completo *</Text>
      <TextInput
        style={styles.input}
        value={form.nombre}
        onChangeText={(text) => setForm({ ...form, nombre: text })}
        placeholder="Ej. Juan Pérez"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.nombre && (
        <Text style={styles.errorTexto}>{errores.nombre}</Text>
      )}

      <Text style={styles.label}>Cédula / Identificación *</Text>
      <TextInput
        style={styles.input}
        value={form.cedula}
        onChangeText={(text) => setForm({ ...form, cedula: text })}
        placeholder="Ej. 1712345678"
        keyboardType="numeric"
        maxLength={10}
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.cedula && (
        <Text style={styles.errorTexto}>{errores.cedula}</Text>
      )}

      <Text style={styles.label}>Carrera *</Text>
      <TextInput
        style={styles.input}
        value={form.carrera}
        onChangeText={(text) => setForm({ ...form, carrera: text })}
        placeholder="Ej. Ingeniería en Sistemas"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.carrera && (
        <Text style={styles.errorTexto}>{errores.carrera}</Text>
      )}

      <Text style={styles.label}>Nivel / Semestre *</Text>
      <TextInput
        style={styles.input}
        value={form.nivel}
        onChangeText={(text) => setForm({ ...form, nivel: text })}
        placeholder="Ej. Séptimo"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.nivel && <Text style={styles.errorTexto}>{errores.nivel}</Text>}

      <Text style={styles.label}>Estado Civil</Text>
      <TextInput
        style={styles.input}
        value={form.estado_civil}
        onChangeText={(text) => setForm({ ...form, estado_civil: text })}
        placeholder="Ej. Soltero"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />

      <Text style={styles.label}>Teléfono / Móvil</Text>
      <TextInput
        style={styles.input}
        value={form.telefono}
        onChangeText={(text) => setForm({ ...form, telefono: text })}
        placeholder="Ej. 0998765432"
        keyboardType="phone-pad"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.telefono && (
        <Text style={styles.errorTexto}>{errores.telefono}</Text>
      )}

      <Text style={styles.label}>Domicilio</Text>
      <TextInput
        style={styles.input}
        value={form.domicilio}
        onChangeText={(text) => setForm({ ...form, domicilio: text })}
        placeholder="Ej. Av. Amazonas y Colón"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />

      <Text style={styles.label}>Email Institucional</Text>
      <TextInput
        style={styles.input}
        value={form.email_institucional}
        onChangeText={(text) => setForm({ ...form, email_institucional: text })}
        placeholder="Ej. juan.perez@inst.edu.ec"
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.email_institucional && (
        <Text style={styles.errorTexto}>{errores.email_institucional}</Text>
      )}

      <Text style={styles.label}>Tipo de Sangre</Text>
      <TextInput
        style={styles.input}
        value={form.tipo_sangre}
        onChangeText={(text) => setForm({ ...form, tipo_sangre: text })}
        placeholder="Ej. O+"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />

      <Text style={styles.label}>Contacto de Emergencia</Text>
      <TextInput
        style={styles.input}
        value={form.contacto_emergencia}
        onChangeText={(text) => setForm({ ...form, contacto_emergencia: text })}
        placeholder="Ej. María Castro (Madre)"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />

      <Text style={styles.label}>Teléfono de Emergencia</Text>
      <TextInput
        style={styles.input}
        value={form.telefono_emergencia}
        onChangeText={(text) => setForm({ ...form, telefono_emergencia: text })}
        placeholder="Ej. 022345678"
        keyboardType="phone-pad"
        placeholderTextColor={dark ? "#888" : "#aaa"}
      />
      {errores.telefono_emergencia && (
        <Text style={styles.errorTexto}>{errores.telefono_emergencia}</Text>
      )}

      <TouchableOpacity style={styles.botonPrimario} onPress={manejarSiguiente}>
        <Text style={styles.botonPrimarioTexto}>
          Siguiente: Datos Académicos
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
      marginBottom: 4,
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
      marginBottom: 12,
      marginTop: 10,
    },
    botonPrimarioTexto: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: 16,
    },
  });
