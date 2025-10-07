import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Platform
} from 'react-native';
import axios from 'axios';

const getBaseURL = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:3001';
  } else {
    return 'http://10.159.204.177:3001';
  }
};

const API_BASE_URL = getBaseURL();

const ListaUsuariosScreen = ({ navigation }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      console.log('Cargando usuarios desde:', `${API_BASE_URL}/api/usuarios`);
      
      const response = await axios.get(`${API_BASE_URL}/api/usuarios`);
      
      console.log('Respuesta completa:', response.data);

      if (response.data.success) {
        setUsuarios(response.data.data || []);
        console.log('Usuarios cargados:', response.data.data);
      } else {
        Alert.alert('Error', response.data.message || 'Error al cargar usuarios');
      }
    } catch (error) {
      console.error('Error completo:', error);
      console.error('Error response:', error.response);
      
      if (error.response) {
        Alert.alert('Error', `Error ${error.response.status}: ${error.response.data?.message || 'Error del servidor'}`);
      } else if (error.request) {
        Alert.alert('Error', 'No se pudo conectar con el servidor. Verifica que esté ejecutándose.');
      } else {
        Alert.alert('Error', error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const getTipoUsuario = (tipo) => {
    if (tipo === 'medico') return 'Médico';
    if (tipo === 'paciente') return 'Paciente';
    return tipo || 'No especificado';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Cargando usuarios...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Usuarios</Text>
      <Text style={styles.subtitle}>Total: {usuarios.length} usuarios</Text>
      
      <ScrollView style={styles.scrollContainer}>
        {usuarios.length === 0 ? (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No hay usuarios registrados</Text>
            <Text style={styles.noDataSubtext}>
              Los usuarios aparecerán aquí cuando se registren en el sistema
            </Text>
          </View>
        ) : (
          usuarios.map((usuario, index) => (
            <View key={usuario.id_usuario || index} style={styles.userCard}>
              <View style={styles.userHeader}>
                <Text style={styles.userName}>
                  {usuario.nombre} {usuario.apellido}
                </Text>
                <View style={[
                  styles.roleBadge, 
                  { 
                    backgroundColor: usuario.tipo_usuario === 'medico' ? '#FF6B6B' : 
                                    usuario.tipo_usuario === 'paciente' ? '#4ECDC4' : '#95a5a6'
                  }
                ]}>
                  <Text style={styles.roleText}>
                    {getTipoUsuario(usuario.tipo_usuario)}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.userEmail}>📧 {usuario.correo}</Text>
              
              <Text style={styles.userId}>ID: {usuario.id_usuario}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={cargarUsuarios}
        >
          <Text style={styles.refreshButtonText}>🔄 Actualizar Lista</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Volver al Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f5',
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f5',
  },
  loadingText: {
    fontSize: 18,
    marginTop: 20,
    color: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollContainer: {
    flex: 1,
    marginBottom: 10,
  },
  userCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  userId: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  noDataContainer: {
    alignItems: 'center',
    padding: 40,
  },
  noDataText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
  },
  noDataSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 10,
  },
  refreshButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ListaUsuariosScreen;