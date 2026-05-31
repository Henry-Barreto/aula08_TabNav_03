import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import { MaterialIcons } from '@expo/vector-icons';

export default function Perfil() {
  const [goal, setGoal] = useState(2000);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <MaterialIcons name="person" size={60} color="#ccc" />
        </View>
        <Text style={styles.name}>João Atleta</Text>
        <Text style={styles.status}>Plano Premium Ativo</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Meta Diária de Calorias</Text>
        <View style={styles.card}>
          <View style={styles.goalHeader}>
            <MaterialIcons name="local-fire-department" size={24} color="#ff9800" />
            <Text style={styles.goalValue}>{Math.round(goal)} kcal</Text>
          </View>
          
          <Slider
            style={{ width: '100%', height: 40 }}
            minimumValue={1500}
            maximumValue={3500}
            step={50}
            value={goal}
            onValueChange={(val) => setGoal(val)}
            minimumTrackTintColor="#cc0000"
            maximumTrackTintColor="#e0e0e0"
            thumbTintColor="#cc0000"
          />
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabelText}>1500</Text>
            <Text style={styles.sliderLabelText}>3500</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estatísticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>75</Text>
            <Text style={styles.statLabel}>kg</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1.78</Text>
            <Text style={styles.statLabel}>m</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>14</Text>
            <Text style={styles.statLabel}>% BF</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configurações</Text>
        <TouchableOpacity style={styles.configItem}>
          <MaterialIcons name="notifications" size={24} color="#666" />
          <Text style={styles.configText}>Notificações</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.configItem}>
          <MaterialIcons name="security" size={24} color="#666" />
          <Text style={styles.configText}>Privacidade e Segurança</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.configItem}>
          <MaterialIcons name="help-outline" size={24} color="#666" />
          <Text style={styles.configText}>Ajuda e Suporte</Text>
          <MaterialIcons name="chevron-right" size={24} color="#ccc" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Padding extra */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#cc0000',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#ffcccc',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  status: {
    fontSize: 14,
    color: '#ffcccc',
    marginTop: 5,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  goalValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  sliderLabelText: {
    color: '#999',
    fontSize: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#cc0000',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  configItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  configText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
  logoutButton: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  logoutText: {
    color: '#cc0000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
