import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Modal, // เพิ่ม import Modal
} from 'react-native';
import { Card, TextInput, Button } from 'react-native-paper'; // เพิ่ม TextInput และ Button
import { AntDesign, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { LineChart, ProgressChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';

const screenWidth = Dimensions.get("window").width;

const chartConfig = {
  backgroundGradientFrom: "#fff",
  backgroundGradientTo: "#fff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(22, 131, 114, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  propsForDots: {
    r: "6",
    strokeWidth: "2",
    stroke: "#168372"
  },
  propsForBackgroundLines: {
    strokeDasharray: "",
  },
};

const data = {
  labels: ["9/7", "9/8", "9/9"],
  datasets: [{
    data: [55, 52, 55],
    color: (opacity = 1) => `rgba(22, 131, 114, ${opacity})`,
    strokeWidth: 2,
  }],
};

const waistData = {
  labels: ["9/7", "9/8", "9/9"],
  datasets: [{
    data: [29, 29, 29],
    color: (opacity = 1) => `rgba(22, 131, 114, ${opacity})`,
    strokeWidth: 2,
  }],
};

const foodData = {
  labels: ["8/11", "8/16", "8/21", "8/26", "8/31", "9/5"],
  datasets: [{
    data: [0, 0, 0, 0, 0, 0],
    color: (opacity = 1) => `rgba(22, 131, 114, ${opacity})`,
    strokeWidth: 2,
  }],
};

const nutrientData = {
  data: [0.44, 0.44, 0.19, 0.17, 0.08, 0.01],
};

const nutrientChartConfig = {
  backgroundGradientFrom: "#fff",
  backgroundGradientTo: "#fff",
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
};

export default function DashboardScreen() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [inputValue, setInputValue] = useState('');

  const openModal = (type) => {
    setModalType(type);
    setInputValue(''); // Reset input value
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const handleSave = () => {
    // Logic to save the new data based on modalType
    console.log(`Saving new ${modalType} value: ${inputValue}`);
    // You would typically update state or call an API here
    closeModal();
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#E6FAF7'}}>
      <ScrollView style={styles.container}>
        {/* Header with Icons */}
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Home')}>
            <AntDesign name="home" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButtonActive} onPress={() => navigation.navigate('Dashboard')}>
            <AntDesign name="pie-chart" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Score')}>
            <MaterialCommunityIcons name="trophy" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Setting')}>
            <AntDesign name="user" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.fireButton}>
            <Image
              source={require("../assets/icons8-fire.gif")}
              style={{ width: 40, height: 40 }}
            />
            <Text style={styles.fireText}>10</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Dashboard</Text>

        {/* Weight Statistics Card */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Weight statistics (kg)</Text>
            <TouchableOpacity onPress={() => openModal('weight')}>
              <AntDesign name="edit" size={20} color="#333" />
            </TouchableOpacity>
          </View>
          <Text style={styles.cardSubtitle}>Target weight 65 kg</Text>
          <View style={styles.chartContainer}>
            <LineChart
              data={data}
              width={screenWidth - 40}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
          <Text style={styles.bmiText}>19.86 BMI / Healthy weight</Text>
        </Card>

        {/* Waist Size Statistics Card */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Waist size statistics (cm)</Text>
            <TouchableOpacity onPress={() => openModal('waist')}>
              <AntDesign name="edit" size={20} color="#333" />
            </TouchableOpacity>
          </View>
          <View style={styles.chartContainer}>
            <LineChart
              data={waistData}
              width={screenWidth - 40}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </Card>
        
        {/* Food Statistics Card */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Food statistics</Text>
            <Text style={styles.daysText}>30 Days</Text>
          </View>
          <View style={styles.chartContainer}>
            <LineChart
              data={foodData}
              width={screenWidth - 40}
              height={200}
              chartConfig={chartConfig}
              style={styles.chart}
              withDots={false}
            />
          </View>
          <Text style={styles.kcalAvgText}>0 kcal Average</Text>
        </Card>

        {/* Exercise Statistics Card */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Exercise statistics</Text>
            <Text style={styles.daysText}>30 Days</Text>
          </View>
          <View style={styles.chartContainer}>
            <LineChart
              data={foodData}
              width={screenWidth - 40}
              height={200}
              chartConfig={chartConfig}
              style={styles.chart}
              withDots={false}
            />
          </View>
        </Card>

        {/* Drink Statistics Card */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Drink statistics</Text>
            <Text style={styles.daysText}>30 Days</Text>
          </View>
          <View style={styles.chartContainer}>
            <LineChart
              data={foodData}
              width={screenWidth - 40}
              height={200}
              chartConfig={chartConfig}
              style={styles.chart}
              withDots={false}
            />
          </View>
        </Card>

        {/* Nutrient Proportions Card */}
        <Card style={[styles.card, styles.nutrientCard]}>
          <Text style={styles.nutrientTitle}>Proportion of nutrients consumed</Text>
          <View style={styles.nutrientContainer}>
            <ProgressChart
              data={nutrientData}
              width={120}
              height={120}
              strokeWidth={16}
              radius={32}
              chartConfig={nutrientChartConfig}
              hideLegend={true}
            />
            <View style={styles.legendContainer}>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#FF8844' }]} />
                <Text style={styles.legendText}>Carb 44%</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#33CC66' }]} />
                <Text style={styles.legendText}>Fat 19%</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#800080' }]} />
                <Text style={styles.legendText}>Protrin 19%</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#FFD700' }]} />
                <Text style={styles.legendText}>Sugar 17%</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#A0B4CC' }]} />
                <Text style={styles.legendText}>Sodium 0.8%</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.legendColor, { backgroundColor: '#5D99C6' }]} />
                <Text style={styles.legendText}>Cholesterol 0.1%</Text>
              </View>
            </View>
          </View>
        </Card>

        <View style={{ height: 50 }} />
      </ScrollView>

      {/* Modal for editing weight/waist */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalType === 'weight' ? 'Enter new weight (kg)' : 'Enter new waist size (cm)'}
            </Text>
            <TextInput
              label={modalType === 'weight' ? 'Weight' : 'Waist size'}
              value={inputValue}
              onChangeText={setInputValue}
              style={styles.modalInput}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <Button onPress={closeModal} mode="outlined" style={{ marginRight: 10 }}>Cancel</Button>
              <Button onPress={handleSave} mode="contained" buttonColor="#375DFB">Save</Button>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6FAF7',
    padding: 10,
    paddingTop: 50,
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#81c784',
    padding: 10,
    borderRadius: 30,
    marginBottom: 20,
    marginHorizontal: 10,
  },
  iconButton: {
    padding: 10,
  },
  iconButtonActive: {
    backgroundColor: '#4caf50',
    padding: 10,
    borderRadius: 20,
  },
  fireButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  fireText: {
    color: '#ff5722',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginHorizontal: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  bmiText: {
    fontSize: 14,
    color: '#168372',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  daysText: {
    fontSize: 12,
    color: '#888',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  kcalAvgText: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  nutrientCard: {
    padding: 20,
  },
  nutrientTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  nutrientContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  legendContainer: {
    justifyContent: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalInput: {
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});