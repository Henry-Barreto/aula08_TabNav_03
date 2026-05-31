import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { MaterialIcons } from '@expo/vector-icons';

export default function Dieta() {
  const [refeicao, setRefeicao] = useState('cafe');

  const dietas = {
    cafe: {
      titulo: 'Café da Manhã',
      horario: '07:30',
      itens: [
        '2 fatias de pão integral',
        '3 ovos mexidos',
        '1 xícara de café sem açúcar',
        '1 porção de mamão'
      ],
      calorias: 450
    },
    almoco: {
      titulo: 'Almoço',
      horario: '12:30',
      itens: [
        '150g de peito de frango grelhado',
        '100g de arroz integral',
        'Salada de folhas à vontade',
        '1 colher de azeite'
      ],
      calorias: 520
    },
    lanche: {
      titulo: 'Lanche da Tarde',
      horario: '16:00',
      itens: [
        '1 iogurte natural',
        '30g de whey protein',
        '1 banana'
      ],
      calorias: 310
    },
    jantar: {
      titulo: 'Jantar',
      horario: '20:00',
      itens: [
        '150g de filé de peixe',
        '100g de batata doce',
        'Brócolis no vapor'
      ],
      calorias: 400
    }
  };

  const currentDiet = dietas[refeicao];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minha Dieta</Text>
      
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Selecione a Refeição:</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={refeicao}
            onValueChange={(itemValue) => setRefeicao(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Café da Manhã" value="cafe" />
            <Picker.Item label="Almoço" value="almoco" />
            <Picker.Item label="Lanche da Tarde" value="lanche" />
            <Picker.Item label="Jantar" value="jantar" />
          </Picker>
        </View>
      </View>

      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.dietCard}>
          <View style={styles.cardHeader}>
            <MaterialIcons name="restaurant-menu" size={28} color="#cc0000" />
            <Text style={styles.cardTitle}>{currentDiet.titulo}</Text>
          </View>
          
          <Text style={styles.timeText}>
            <MaterialIcons name="access-time" size={16} color="#666" /> Horário: {currentDiet.horario}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.itemsTitle}>Alimentos:</Text>
          {currentDiet.itens.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <MaterialIcons name="check-circle" size={20} color="#4caf50" />
              <Text style={styles.itemText}>{item}</Text>
            </View>
          ))}

          <View style={styles.divider} />
          
          <View style={styles.caloriesContainer}>
            <Text style={styles.caloriesLabel}>Total Estimado:</Text>
            <Text style={styles.caloriesValue}>{currentDiet.calorias} kcal</Text>
          </View>
        </View>
        
        {/* Extra padding */}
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
  pickerContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '600',
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  picker: {
    height: 55,
    width: '100%',
  },
  contentContainer: {
    flex: 1,
  },
  dietCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  timeText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
  itemsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 10,
  },
  caloriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 8,
    marginTop: 5,
  },
  caloriesLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#cc0000',
  },
  caloriesValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#cc0000',
  },
});
