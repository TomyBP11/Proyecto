import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar
} from 'react-native';

export default function User({ route, navigation }) {
  // Fallbacks seguros por si no llega algo en params
  const user = route?.params?.user || {
    id_usuario: '—',
    nombre: 'Usuario',
    apellido: 'Invitado',
    correo: 'sin-correo@ejemplo.com',
    tipo_usuario: 'paciente'
  };

  console.log('Datos del usuario en User:', user);
  console.log('Tipo de usuario recibido:', user.tipo_usuario);

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmar = window.confirm('¿Estás seguro de que quieres cerrar sesión?');
      if (confirmar) window.location.href = window.location.origin;
    } else {
      Alert.alert('Cerrar sesión', '¿Estás seguro de que quieres cerrar sesión?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sí, cerrar sesión', onPress: () => navigation.replace('Login') }
      ]);
    }
  };

  const getTipoUsuario = () => {
    if (user.tipo_usuario === 'medico') return 'Médico';
    if (user.tipo_usuario === 'paciente') return 'Paciente';
    if (user.tipo_usuario) return user.tipo_usuario;
    return 'No especificado';
  };

  const isMedico = user.tipo_usuario === 'medico';
  const fullName = `${user.nombre || ''} ${user.apellido || ''}`.trim();
  const initials =
    (user.nombre?.[0] || 'U').toUpperCase() + (user.apellido?.[0] || 'I').toUpperCase();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {/* Fondos decorativos */}
      <View style={styles.bgTop} />
      <View style={styles.bgBottom} />

      <View style={styles.wrapper}>
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.brand}>SaludPlus</Text>
          <Text style={styles.subtitle}>Panel de {isMedico ? 'médico' : 'paciente'}</Text>
        </View>

        {/* Tarjeta de perfil */}
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{fullName || 'Usuario'}</Text>
              <Text style={styles.email}>{user.correo}</Text>
              <View style={styles.roleRow}>
                <View style={[styles.roleChip, isMedico ? styles.chipMed : styles.chipPac]}>
                  <Text
                    style={[
                      styles.roleText,
                      isMedico ? styles.chipMedText : styles.chipPacText
                    ]}
                  >
                    {getTipoUsuario()}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Bloque de información */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Información del usuario</Text>
            <InfoItem label="ID" value={user.id_usuario} />
            <InfoItem label="Nombre" value={user.nombre} />
            <InfoItem label="Apellido" value={user.apellido} />
            <InfoItem label="Correo" value={user.correo} />
            <InfoItem label="Rol" value={getTipoUsuario()} />
          </View>

          {/* Acciones */}
          <View style={styles.actions}>
            <OutlineButton
              text="Ver lista de usuarios"
              onPress={() => navigation.navigate('ListaUsuarios')}
            />
            <PrimaryButton text="Cerrar sesión" onPress={handleLogout} />
          </View>
        </View>

        <Text style={styles.footer}>© 2025 SaludPlus • Datos protegidos</Text>
      </View>
    </SafeAreaView>
  );
}

/* ---------- Subcomponentes ---------- */
function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value ?? '—'}</Text>
    </View>
  );
}

function PrimaryButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.primaryBtn} onPress={onPress} activeOpacity={0.88}>
      <Text style={styles.primaryBtnText}>{text}</Text>
    </TouchableOpacity>
  );
}

function OutlineButton({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.outlineBtn} onPress={onPress} activeOpacity={0.88}>
      <Text style={styles.outlineBtnText}>{text}</Text>
    </TouchableOpacity>
  );
}

/* ---------- Estilos coherentes con App.js (Consultorio 2025) ---------- */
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
    position: 'absolute',
    top: -140,
    right: -120,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: COLORS.mint,
    opacity: 0.18
  },
  bgBottom: {
    position: 'absolute',
    bottom: -160,
    left: -140,
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: COLORS.teal,
    opacity: 0.15
  },
  wrapper: { flex: 1, paddingHorizontal: 24, paddingTop: 8 },

  header: { alignItems: 'center', marginBottom: 16 },
  brand: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.muted, marginTop: 2 },

  card: {
    width: '100%',
    alignSelf: 'center',
    maxWidth: 480,
    padding: 22,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 14 },
    shadowRadius: 24,
    elevation: 6
  },
  row: { flexDirection: 'row', gap: 16, marginBottom: 14 },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#E8FFFA',
    borderWidth: 1,
    borderColor: '#C8F3EA',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: { fontSize: 22, fontWeight: '800', color: COLORS.teal },
  name: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  email: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  roleRow: { marginTop: 8, flexDirection: 'row' },
  roleChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    alignSelf: 'flex-start'
  },
  chipMed: { backgroundColor: '#E6FFFA' },
  chipPac: { backgroundColor: '#EEF7FF' },
  roleText: { fontWeight: '700' },
  chipMedText: { color: COLORS.teal },
  chipPacText: { color: '#2563EB' },

  infoBox: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E6ECF2',
    marginTop: 10
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 10
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8
  },
  infoLabel: { color: COLORS.muted, fontSize: 13 },
  infoValue: { color: COLORS.text, fontSize: 14, fontWeight: '600' },

  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  outlineBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white
  },
  outlineBtnText: { color: COLORS.teal, fontSize: 15, fontWeight: '800' },
  primaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center'
  },
  primaryBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '800' },

  footer: {
    textAlign: 'center',
    marginTop: 18,
    color: COLORS.muted,
    fontSize: 12
  }
});
