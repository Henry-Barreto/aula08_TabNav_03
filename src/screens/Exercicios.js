import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function Exercicios() {
  const treinos = [
    { id: 1, nome: 'Treino A - Peito e Tríceps', icon: 'fitness-center' },
    { id: 2, nome: 'Treino B - Costas e Bíceps', icon: 'fitness-center' },
    { id: 3, nome: 'Treino C - Pernas e Ombros', icon: 'directions-run' },
    { id: 4, nome: 'Cardio - 30 min', icon: 'directions-bike' },
    { id: 5, nome: 'Abdominais', icon: 'accessibility-new' },
    { id: 6, nome: 'Alongamento', icon: 'self-improvement' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Treinos</Text>
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {treinos.map((treino) => (
          <TouchableOpacity key={treino.id} style={styles.card}>
            <View style={styles.iconContainer}>
              <MaterialIcons name={treino.icon} size={32} color="#fff" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{treino.nome}</Text>
              <Text style={styles.cardSubtitle}>Toque para ver detalhes</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#cc0000" />
          </TouchableOpacity>
        ))}
        
        {/* Espaçamento extra no final para não ficar por baixo da aba */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  scrollContainer: {
    flex: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    backgroundColor: '#cc0000', // WellHub red style
    padding: 10,
    borderRadius: 10,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
