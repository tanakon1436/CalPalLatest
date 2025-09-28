import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Image,
  SafeAreaView,
} from 'react-native';
import { Card } from 'react-native-paper';
import { AntDesign, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { ProgressBar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default function ScoreScreen() {
  const [isRatingModalVisible, setRatingModalVisible] = useState(false);
  const navigation = useNavigation();
  
  const healthinessData = [
    { label: 'S', count: 2, color: '#6A5ACD' },
    { label: 'A', count: 6, color: '#32CD32' },
    { label: 'B', count: 5, color: '#FFD700' },
    { label: 'C', count: 10, color: '#FFA500' },
    { label: 'D', count: 5, color: '#FF8C00' },
    { label: 'E', count: 6, color: '#DC143C' },
  ];

  const maxCount = Math.max(...healthinessData.map(item => item.count));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FAF7' }}>
      <ScrollView style={styles.container}>
        {/* Header with Icons - Replicated from other screens */}
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Home')}>
            <AntDesign name="home" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Dashboard')}>
            <AntDesign name="pie-chart" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButtonActive} onPress={() => navigation.navigate('Score')}>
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

        <Card style={styles.scoreCard}>
          <View style={styles.scoreContent}>
            <Image
              source={require('../assets/scorelogo.png')}
              style={styles.image}
            />
            <Text style={styles.scoreTitle}>Healthiness Score</Text>
          </View>

          <TouchableOpacity style={styles.helpIcon} onPress={() => setRatingModalVisible(true)}>
            <FontAwesome5 name="question-circle" size={20} color="#888" />
          </TouchableOpacity>
          
          <View style={styles.tabContainer}>
            <TouchableOpacity style={styles.tabActive}>
              <Text style={styles.tabTextActive}>7 Days</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>30 Days</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>90 Days</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.scoreList}>
            {healthinessData.map((item, index) => (
              <View key={index} style={styles.scoreItem}>
                <View style={[styles.scoreLabel, { backgroundColor: item.color }]}>
                  <Text style={styles.scoreLabelText}>{item.label}</Text>
                </View>
                <View style={styles.progressBarContainer}>
                  <ProgressBar
                    progress={item.count / maxCount}
                    color={item.color}
                    style={styles.progressBar}
                  />
                </View>
                <Text style={styles.scoreCount}>{item.count}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Streak Container */}
        <View style={styles.streakContainer}>
          <Image // เปลี่ยนจาก MaterialCommunityIcons เป็น Image
            source={require("../assets/icons8-fire.gif")}
            style={styles.streakImage}
          />
          <Text style={styles.streakText}>10 day streak</Text>
          <Text style={styles.streakDescription}>
            Log every day consecutively to increase your streak.
          </Text>
        </View>

        {/* Healthiness Rating Modal */}
        <Modal
          visible={isRatingModalVisible}
          animationType="fade"
          transparent
          onRequestClose={() => setRatingModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity onPress={() => setRatingModalVisible(false)} style={styles.modalCloseButton}>
                <FontAwesome5 name="times-circle" size={24} color="#888" />
              </TouchableOpacity>
              
              <View style={styles.modalImageHeader}>
                <Image
                  source={require('../assets/scorelogo.png')}
                  style={styles.modalBunnyImage}
                />
                <Text style={styles.modalTitle}>Healthiness Rating of Food</Text>
              </View>

              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#6A5ACD' }]}>S</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Perfect:</Text> The healthiest food. Well-balanced in nutrients, low in fat, sugar, and sodium.</Text>
                </View>
              </Card>
              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#32CD32' }]}>A</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Very healthy food:</Text> Highly nutritious, suitable for regular consumption.</Text>
                </View>
              </Card>
              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#FFD700' }]}>B</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Good:</Text> Generally healthy food, but may contain some elements to watch out for.</Text>
                </View>
              </Card>
              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#FFA500' }]}>C</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Average:</Text> Has both pros and cons. Suitable for occasional consumption.</Text>
                </View>
              </Card>
              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#FF8C00' }]}>D</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Poor:</Text> Unbalanced nutrition, high in fat sugar, or sodium.</Text>
                </View>
              </Card>
              <Card style={styles.ratingCard}>
                <View style={styles.ratingItem}>
                  <Text style={[styles.ratingLabel, { backgroundColor: '#DC143C' }]}>E</Text>
                  <Text style={styles.ratingText}><Text style={styles.ratingBold}>Very Poor:</Text> Unhealthy food. Frequent consumption increases the risk of chronic diseases.</Text>
                </View>
              </Card>
            </View>
          </View>
        </Modal>
      </ScrollView>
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
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  scoreCard: {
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
  scoreContent: {
    alignItems: 'center',
    marginBottom: 10,
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 10,
  },
  scoreTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  helpIcon: {
    position: 'absolute',
    top: 15,
    right: 15,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    padding: 5,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabActive: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    color: '#888',
  },
  tabTextActive: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  scoreList: {
    paddingHorizontal: 10,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  scoreLabel: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  scoreLabelText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  progressBarContainer: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
  },
  progressBar: {
    height: '100%',
    borderRadius: 5,
  },
  scoreCount: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
    minWidth: 20,
  },
  streakContainer: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  streakImage: {
    width: 40,
    height: 40,
  },
  streakText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF4500',
    marginTop: 5,
  },
  streakDescription: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginTop: 5,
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
    width: '90%',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  modalImageHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalBunnyImage: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ratingCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 5,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    width: '100%',
  },
  ratingItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ratingLabel: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  ratingText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  ratingBold: {
    fontWeight: 'bold',
  },
});