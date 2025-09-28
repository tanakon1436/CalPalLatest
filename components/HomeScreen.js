import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Image, SafeAreaView, Dimensions } from "react-native";
import { Card, TextInput, Button } from "react-native-paper";
import { AntDesign, FontAwesome5, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import dayjs from 'dayjs';
import 'dayjs/locale/th';

dayjs.locale('en');

const screenWidth = Dimensions.get("window").width;

export default function HomeScreen() {
  const navigation = useNavigation();
  const [water, setWater] = useState(0.0);
  const [weight, setWeight] = useState(57.6);
  const [waist, setWaist] = useState(29);
  const [kcal, setKcal] = useState(1200);

  // States for modals
  const [isWaterModalVisible, setWaterModalVisible] = useState(false);
  const [isWeightModalVisible, setWeightModalVisible] = useState(false);
  const [isWaistModalVisible, setWaistModalVisible] = useState(false);
  
  // เพิ่ม state ใหม่สำหรับป๊อปอัปเพิ่มอาหาร
  const [isAddFoodModalVisible, setAddFoodModalVisible] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState('');
  const [foodName, setFoodName] = useState('');
  const [foodKcal, setFoodKcal] = useState('');
  
  // เพิ่ม state สำหรับจัดการวันที่
  const [currentDate, setCurrentDate] = useState(dayjs());

  // Handlers
  const handleAddWater = (amount) => setWater(prev => prev + amount);
  const handleSubtractWater = (amount) => setWater(prev => Math.max(0, prev - amount));

  const closeWaterModal = () => setWaterModalVisible(false);
  const closeWeightModal = () => setWeightModalVisible(false);
  const closeWaistModal = () => setWaistModalVisible(false);
  
  const handleOpenAddFoodModal = (meal) => {
    setSelectedMeal(meal);
    setAddFoodModalVisible(true);
  };
  
  const handleAddFood = () => {
    console.log(`เพิ่มอาหาร: ${foodName}, แคลอรี่: ${foodKcal} kcal, มื้อ: ${selectedMeal}`);
    setAddFoodModalVisible(false);
    setFoodName('');
    setFoodKcal('');
  };
  
  // Handlers สำหรับเปลี่ยนวันที่
  const handleNextDay = () => {
    setCurrentDate(currentDate.add(1, 'day'));
  };
  
  const handlePreviousDay = () => {
    setCurrentDate(currentDate.subtract(1, 'day'));
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FAF7' }}>
      <ScrollView style={styles.container}>
        {/* Header with Icons */}
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButtonActive} onPress={() => navigation.navigate('Home')}>
            <AntDesign name="home" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Dashboard')}>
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

        {/* Date */}
        <View style={styles.dateContainer}>
          <TouchableOpacity onPress={handlePreviousDay}>
            <AntDesign name="left" size={20} color="#333" />
          </TouchableOpacity>
          <Text style={styles.dateText}>{currentDate.format('D MMMM')}</Text>
          <TouchableOpacity onPress={handleNextDay}>
            <AntDesign name="right" size={20} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <TouchableOpacity onPress={() => setWaterModalVisible(true)} style={styles.statItem}>
              <View style={styles.statTopRow}>
                <MaterialCommunityIcons name="water" size={24} color="#333" />
                <Text style={styles.statTitle}>Water</Text>
              </View>
              <Text style={styles.statValue}>{water.toFixed(1)} L</Text>
              <Text style={styles.statLabel}>Drink more water 💧</Text>
            </TouchableOpacity>

            <View style={styles.statItem}>
              <View style={styles.statTopRow}>
                <MaterialCommunityIcons name="fire" size={24} color="#333" />
                <Text style={styles.statTitle}>Kcal</Text>
              </View>
              <Text style={styles.statValue}>{kcal} kcal</Text>
              <Text style={styles.statLabel}>Target 2500 kcal</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <TouchableOpacity onPress={() => setWeightModalVisible(true)} style={[styles.statItem, { backgroundColor: '#FFD6D6' }]}>
              <View style={styles.statTopRow}>
                <FontAwesome5 name="weight-hanging" size={20} color="#333" />
                <Text style={styles.statTitle}>Weight</Text>
              </View>
              <Text style={styles.statValue}>{weight} KG</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setWaistModalVisible(true)} style={[styles.statItem, { backgroundColor: '#FFD6D6' }]}>
              <View style={styles.statTopRow}>
                <MaterialCommunityIcons name="ruler" size={20} color="#333" />
                <Text style={styles.statTitle}>Waist</Text>
              </View>
              <Text style={styles.statValue}>{waist} CM</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Macronutrients */}
        <Card style={styles.macroCard}>
          <View style={styles.macroContainer}>
            <Text style={styles.macroText}>Protein</Text>
            <Text style={styles.macroValue}>20 / 110 g</Text>
          </View>
          <View style={styles.macroContainer}>
            <Text style={styles.macroText}>Carb</Text>
            <Text style={styles.macroValue}>104 / 281 g</Text>
          </View>
          <View style={styles.macroContainer}>
            <Text style={styles.macroText}>Fat</Text>
            <Text style={styles.macroValue}>54 / 74 g</Text>
          </View>
        </Card>

        <Card style={styles.kcalCard}>
          <View style={styles.kcalRow}>
            <Text style={styles.kcalTitle}>Kcal Summary</Text>
            <Text style={styles.kcalTotal}>{kcal} kcal</Text>
          </View>
        </Card>

        {/* Meals */}
        <View style={styles.mealList}>
          {['Breakfast','Lunch','Dinner'].map((meal, idx) => (
            <View key={idx}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealTitle}>{meal}</Text>
                <TouchableOpacity onPress={() => handleOpenAddFoodModal(meal)}>
                  <FontAwesome name="plus-circle" size={24} color="#4B88D6" />
                </TouchableOpacity>
              </View>
              <Card style={styles.mealCard}><Text>ตัวอย่างอาหาร - 100 kcal</Text></Card>
            </View>
          ))}
        </View>

        {/* ---------------- Modals ---------------- */}
        {/** Water Modal **/}
        <Modal visible={isWaterModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContentSmall}>
              <Image source={require('../assets/drinkwater.png')} style={styles.modalImage} />
              <Text style={styles.modalTitle}>Water drinking record</Text>
              <Text style={styles.modalDate}>{currentDate.format('D MMMM')}</Text>
              <View style={styles.goalContainer}>
                <Text style={styles.goalText}>Goal 1.8 L</Text>
              </View>
              <View style={styles.waterLogRow}>
                <View style={styles.waterDisplay}>
                  <Text style={styles.waterValueText}>{water.toFixed(1)}</Text>
                  <Text style={styles.waterUnitText}>Litres</Text>
                </View>
                <View>
                  <View style={styles.waterButtonRow}>
                    <TouchableOpacity onPress={() => handleSubtractWater(0.25)} style={styles.waterButton}>
                      <Text style={styles.waterButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.waterButtonLabel}>1 cup</Text>
                    <TouchableOpacity onPress={() => handleAddWater(0.25)} style={styles.waterButton}>
                      <Text style={styles.waterButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.waterButtonRow}>
                    <TouchableOpacity onPress={() => handleSubtractWater(0.1)} style={styles.waterButton}>
                      <Text style={styles.waterButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.waterButtonLabel}>100 ml</Text>
                    <TouchableOpacity onPress={() => handleAddWater(0.1)} style={styles.waterButton}>
                      <Text style={styles.waterButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View style={styles.modalButtons}>
                <Button onPress={closeWaterModal} mode="outlined">Cancel</Button>
                <Button onPress={closeWaterModal} mode="contained" buttonColor="#375DFB">Save</Button>
              </View>
            </View>
          </View>
        </Modal>

        {/** Weight Modal **/}
        <Modal visible={isWeightModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContentSmall}>
              <Text style={styles.modalTitle}>Target weight (kg)</Text>
              <TextInput
                label="Weight"
                value={weight.toString()}
                onChangeText={(text) => setWeight(parseFloat(text) || 0)}
                keyboardType="numeric"
                style={styles.modalInput}
              />
              <View style={styles.modalButtons}>
                <Button onPress={closeWeightModal} mode="outlined">Cancel</Button>
                <Button onPress={closeWeightModal} mode="contained" buttonColor="#375DFB">Save</Button>
              </View>
            </View>
          </View>
        </Modal>

        {/** Waist Modal **/}
        <Modal visible={isWaistModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContentSmall}>
              <Text style={styles.modalTitle}>Waist (cm)</Text>
              <TextInput
                label="Waist"
                value={waist.toString()}
                onChangeText={(text) => setWaist(parseFloat(text) || 0)}
                keyboardType="numeric"
                style={styles.modalInput}
              />
              <View style={styles.modalButtons}>
                <Button onPress={closeWaistModal} mode="outlined">Cancel</Button>
                <Button onPress={closeWaistModal} mode="contained" buttonColor="#375DFB">Save</Button>
              </View>
            </View>
          </View>
        </Modal>
        
        {/** เพิ่ม Modal ใหม่สำหรับเพิ่มอาหาร **/}
        <Modal visible={isAddFoodModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContentSmall, { alignItems: 'flex-end' }]}>
              <Image source={require('../assets/rabbiteat.png')} style={{ width: 250, height: 210, marginBottom: 10 }} />
              
              <Text style={[styles.modalTitle, { width: '100%', textAlign: 'center' }]}>Add Food to {selectedMeal}</Text>
              <TextInput
                label="Food Name"
                value={foodName}
                onChangeText={setFoodName}
                style={[styles.modalInput, { width: '100%' }]}
              />
              <TextInput
                label="Kcal"
                value={foodKcal}
                onChangeText={setFoodKcal}
                keyboardType="numeric"
                style={[styles.modalInput, { width: '100%' }]}
              />
              <View style={[styles.modalButtons, { width: '100%' }]}>
                <Button onPress={() => setAddFoodModalVisible(false)} mode="outlined" style={{ marginRight: 10 }}>Cancel</Button>
                <Button onPress={handleAddFood} mode="contained" buttonColor="#375DFB">Add</Button>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E6FAF7", padding: 10, paddingTop: 50 },
  headerIcons: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#81c784', padding: 10, borderRadius: 30, marginBottom: 20, marginHorizontal: 10 },
  iconButton: { padding: 10 },
  iconButtonActive: { backgroundColor: '#4caf50', padding: 10, borderRadius: 20 },
  fireButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 15, borderRadius: 20 },
  fireText: { color: '#ff5722', fontWeight: 'bold', marginLeft: 5,fontSize: 20 },
  dateContainer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginBottom: 20 },
  dateText: { fontSize: 18, fontWeight: "bold", marginHorizontal: 10 },
  statsContainer: { backgroundColor: '#fff', borderRadius: 20, padding: 10, marginHorizontal: 10 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  statItem: { flex: 1, marginHorizontal: 5, padding: 15, backgroundColor: "#E5F7FF", borderRadius: 12 },
  statTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  statTitle: { fontSize: 14, color: "#444" },
  statValue: { fontSize: 18, fontWeight: "bold", marginTop: 5 },
  statLabel: { fontSize: 12, color: '#888' },
  macroCard: { marginVertical: 10, marginHorizontal: 10, padding: 15, borderRadius: 12, backgroundColor: "#FFF9E6" },
  macroContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  macroText: { fontSize: 14, marginVertical: 2 },
  macroValue: { fontSize: 14, fontWeight: 'bold' },
  kcalCard: { marginVertical: 10, marginHorizontal: 10, padding: 15, borderRadius: 12, backgroundColor: "#E6F7FF" },
  kcalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  kcalTitle: { fontSize: 16, fontWeight: "bold" },
  kcalTotal: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  mealList: { margin: 10 },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 5 },
  mealTitle: { fontSize: 16, fontWeight: "bold" },
  mealCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, padding: 15, borderRadius: 10, backgroundColor: "#fff" },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContentSmall: { width: '80%', padding: 20, backgroundColor: 'white', borderRadius: 12, alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  modalInput: { marginBottom: 10, width: '100%' },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', width: '100%' },
  modalImage: { width: 150, height: 150, alignSelf: 'center', marginBottom: 10 },
  modalDate: { fontSize: 16, color: '#888', marginBottom: 10 },
  goalContainer: { backgroundColor: '#FFD700', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 5, marginBottom: 20 },
  goalText: { fontSize: 14, fontWeight: 'bold' },
  waterLogRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', width: '100%', marginBottom: 20 },
  waterDisplay: { backgroundColor: '#E0F0FF', padding: 15, borderRadius: 10, alignItems: 'center', width: 100 },
  waterValueText: { fontSize: 24, fontWeight: 'bold', color: '#4B88D6' },
  waterUnitText: { fontSize: 12, color: '#4B88D6' },
  waterButtonRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  waterButton: { backgroundColor: '#E0F0FF', width: 40, height: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  waterButtonText: { fontSize: 24, color: '#4B88D6' },
  waterButtonLabel: { marginHorizontal:  15, fontSize: 16 },
});