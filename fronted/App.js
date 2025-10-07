// fronted/App.js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Text,
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar,
  ActivityIndicator
} from 'react-native';
import axios from 'axios';
import User from './User';
import ListaUsuariosScreen from './ListaUsuariosScreen';

const Stack = createStackNavigator();

/* ================== CONFIG API ================== */
const getBaseURL = () => {
  if (Platform.OS === 'web') return 'http://localhost:3001';
  // En dispositivo físico usa tu IPv4 real en la Wi-Fi:
  return 'http://192.168.56.1:3001';
};
const API_BASE_URL = getBaseURL();
const api = axios.create({ baseURL: `${API_BASE_URL}/api` });
/* ================================================ */

function LoginScreen({ navigation }) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('paciente');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      const { data } = await api.post('/auth/login', { correo, contrasena });
      if (data.success) {
        navigation.replace('User', { user: data.user });
      } else {
        Alert.alert('Error', data.message || 'Credenciales inválidas');
      }
    } catch (e) {
      Alert.alert('Sin conexión', `No se pudo conectar. URL: ${API_BASE_URL}`);
      console.log(e?.message || e);
    } finally {
      setLoading(false);
    }
  };

  const handleRegistro = async () => {
    try {
      setLoading(true);
      const { data } = await api.post('/auth/registro', {
        nombre,
        apellido,
        correo,
        contrasena,
        tipo_usuario: tipoUsuario
      });
      if (data.success) {
        Alert.alert('Registro exitoso', `Bienvenido(a), ${nombre}`);
        setEsRegistro(false);
        setNombre(''); setApellido(''); setCorreo(''); setContrasena('');
      } else {
        Alert.alert('Error', data.message || 'No se pudo registrar');
      }
    } catch (e) {
      Alert.alert('Sin conexión', `No se pudo conectar. URL: ${API_BASE_URL}`);
      console.log(e?.message || e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* Fondos decorativos */}
      <View style={styles.bgTop} />
      <View style={styles.bgBottom} />

      <View style={styles.wrapper}>
        {/* Marca */}
        <View style={styles.brand}>
          <View style={styles.brandIcon}><Text style={styles.brandIconTxt}>🩺</Text></View>
          <View>
            <Text style={styles.brandTitle}>SaludPlus</Text>
            <Text style={styles.brandSubtitle}>Consultorio inteligente</Text>
          </View>
        </View>

        {/* Tarjeta */}
        <View style={styles.card}>
          <Text style={styles.title}>{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</Text>
          <Text style={styles.subtitle}>
            {esRegistro
              ? 'Regístrate para gestionar pacientes y citas'
              : 'Accede para continuar con tus consultas'}
          </Text>

          {esRegistro && (
            <>
              <Field label="Nombre(s)" value={nombre} onChangeText={setNombre} placeholder="Juan" />
              <Field label="Apellido(s)" value={apellido} onChangeText={setApellido} placeholder="Pérez" />
            </>
          )}

          <Field
            label="Correo electrónico"
            value={correo}
            onChangeText={setCorreo}
            placeholder="correo@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Field
            label="Contraseña"
            value={contrasena}
            onChangeText={setContrasena}
            placeholder="********"
            secureTextEntry
          />

          {esRegistro && (
            <>
              <Text style={styles.radioLabel}>Tipo de usuario</Text>
              <View style={styles.radioGroup}>
                <Radio
                  label="Paciente"
                  selected={tipoUsuario === 'paciente'}
                  onPress={() => setTipoUsuario('paciente')}
                />
                <Radio
                  label="Médico"
                  selected={tipoUsuario === 'medico'}
                  onPress={() => setTipoUsuario('medico')}
                />
              </View>
            </>
          )}

          <PrimaryButton
            text={esRegistro ? 'Crear cuenta' : 'Entrar'}
            onPress={esRegistro ? handleRegistro : handleLogin}
            loading={loading}
          />

          <TouchableOpacity style={styles.switchButton} onPress={() => setEsRegistro(!esRegistro)} disabled={loading}>
            <Text style={styles.switchText}>
              {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© 2025 SaludPlus • Historial clínico seguro</Text>
      </View>
    </SafeAreaView>
  );
}

/* ====== Subcomponentes UI ====== */
function Field(props) {
  const { label } = props;
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...props} style={styles.input} placeholderTextColor="#9AA4B2" />
    </View>
  );
}

function Radio({ label, selected, onPress }) {
  return (
    <TouchableOpacity style={styles.radio} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.radioDot, selected && styles.radioDotSelected]} />
      <Text style={styles.radioText}>{label}</Text>
    </TouchableOpacity>
  );
}

function PrimaryButton({ text, onPress, loading }) {
  return (
    <TouchableOpacity
      style={[styles.primaryBtn, loading && { opacity: 0.7 }]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.9}
    >
      {loading ? <ActivityIndicator /> : <Text style={styles.primaryBtnText}>{text}</Text>}
    </TouchableOpacity>
  );
}

/* ====== Navegación ====== */
function MainApp() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="User" component={User} />
        <Stack.Screen name="ListaUsuarios" component={ListaUsuariosScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/* ====== Estilos “Consultorio 2025” ====== */
const COLORS = {
  bg: '#F6FAFC',
  mint: '#22C3A6',
  teal: '#0EA5A8',
  dark: '#0F172A',
  text: '#1F2A44',
  muted: '#6B7A90',
  white: '#FFFFFF',
  card: 'rgba(255,255,255,0.85)',
  glassBorder: 'rgba(255,255,255,0.6)'
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  bgTop: {
    position: 'absolute', top: -140, right: -120,
    width: 340, height: 340, borderRadius: 170,
    backgroundColor: COLORS.mint, opacity: 0.18
  },
  bgBottom: {
    position: 'absolute', bottom: -160, left: -140,
    width: 380, height: 380, borderRadius: 190,
    backgroundColor: COLORS.teal, opacity: 0.15
  },
  wrapper: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },

  brand: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', gap: 12, marginBottom: 18 },
  brandIcon: {
    width: 56, height: 56, borderRadius: 16, backgroundColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.dark, shadowOpacity: 0.08, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 4
  },
  brandIconTxt: { fontSize: 26 },
  brandTitle: { fontSize: 22, fontWeight: '800', color: COLORS.text, letterSpacing: 0.3 },
  brandSubtitle: { fontSize: 13, color: COLORS.muted, marginTop: 2 },

  card: {
    width: '100%', alignSelf: 'center', maxWidth: 440, padding: 22,
    borderRadius: 20, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.glassBorder,
    shadowColor: COLORS.dark, shadowOpacity: 0.10, shadowOffset: { width: 0, height: 14 }, shadowRadius: 24, elevation: 6
  },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text, textAlign: 'center' },
  subtitle: { marginTop: 6, marginBottom: 16, textAlign: 'center', color: COLORS.muted },

  field: { marginBottom: 12 },
  label: { fontSize: 13, color: COLORS.muted, marginBottom: 6 },
  input: {
    height: 50, paddingHorizontal: 16, borderRadius: 14,
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#E6ECF2',
    color: COLORS.text, shadowColor: COLORS.dark, shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 }, shadowRadius: 3, elevation: 1
  },

  radioLabel: { fontSize: 13, color: COLORS.muted, marginTop: 6, marginBottom: 8 },
  radioGroup: { flexDirection: 'row', gap: 14, marginBottom: 6 },
  radio: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12,
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#E6ECF2'
  },
  radioDot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: COLORS.teal, marginRight: 8 },
  radioDotSelected: { backgroundColor: COLORS.teal, borderColor: COLORS.teal },
  radioText: { color: COLORS.text, fontSize: 14, fontWeight: '600' },

  primaryBtn: {
    height: 52, borderRadius: 16, backgroundColor: COLORS.teal,
    justifyContent: 'center', alignItems: 'center', marginTop: 8
  },
  primaryBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },

  switchButton: { alignSelf: 'center', paddingVertical: 14 },
  switchText: { color: COLORS.teal, fontSize: 14, fontWeight: '700' },

  footer: { textAlign: 'center', marginTop: 18, color: COLORS.muted, fontSize: 12 }
});

export default MainApp;
