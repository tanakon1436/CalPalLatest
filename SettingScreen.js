import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Switch,
  Modal,
  Linking,
  Image,
} from 'react-native';
import { AntDesign, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const SETTINGS_DATA = [
  {
    type: 'profile',
    icon: 'user',
    text: 'john.sureanyone@gmail.com',
  },
  {
    type: 'switch',
    icon: 'heartbeat',
    text: 'Health recommendations',
    isToggled: false,
  },
  {
    type: 'switch',
    icon: 'bell',
    text: 'Notification to record',
    isToggled: true,
  },
  {
    type: 'divider',
    text: 'Set up your information',
    action: 'setupInfo',
  },
  {
    type: 'menu',
    icon: 'check-square-o',
    text: 'Nutritional goals',
    value: 'Automatic',
    modalType: 'input',
    inputPlaceholder: 'Enter goal',
    initialValue: 'Automatic',
  },
  {
    type: 'menu',
    icon: 'bullseye',
    text: 'Weekly goal',
    value: '0.3 kg',
    modalType: 'input',
    inputPlaceholder: 'Enter weekly goal (kg)',
    initialValue: '0.3',
  },
  {
    type: 'menu',
    icon: 'flag',
    text: 'Target weight',
    value: '70 kg',
    modalType: 'input',
    inputPlaceholder: 'Enter target weight (kg)',
    initialValue: '70',
  },
  {
    type: 'divider',
    text: 'Support / Report an issue or provide feedback',
  },
  {
    type: 'menu',
    icon: 'hands-helping',
    text: 'Contact Us',
    action: 'email',
    emailTo: 'support@yourdomain.com',
  },
];

const initialSetupInfo = [
  { text: 'Year of birth', value: '2005', icon: 'calendar-alt', keyboardType: 'numeric' },
  { text: 'Gender', value: 'Male', icon: 'venus-mars', keyboardType: 'default' },
  { text: 'Blood type', value: 'B', icon: 'tint', keyboardType: 'default' },
  { text: 'Height ( cm )', value: '180 cm', icon: 'ruler-vertical', keyboardType: 'numeric' },
  { text: 'Weight ( kg )', value: '55 kg', icon: 'weight', keyboardType: 'numeric' },
  { text: 'Workouts', value: 'No exercise', icon: 'running', keyboardType: 'default' },
];

export default function SettingScreen() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalData, setModalData] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [setupInfoData, setSetupInfoData] = useState(initialSetupInfo);
  const [editMode, setEditMode] = useState(null);

  const openModal = (type, item = {}) => {
    setModalType(type);
    setModalData(item);
    if (type === 'input') {
      setInputValue(item.initialValue);
    }
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditMode(null); // Reset edit mode when closing
  };

  const handleEditInfo = (item) => {
    setEditMode(item);
    setInputValue(item.value.replace(/[^0-9.]/g, ''));
  };

  const handleSaveInfo = () => {
    const newData = setupInfoData.map(item => {
      if (item.text === editMode.text) {
        let savedValue = inputValue;
        if (item.text === 'Height ( cm )') {
          savedValue += ' cm';
        } else if (item.text === 'Weight ( kg )') {
          savedValue += ' kg';
        }
        return { ...item, value: savedValue };
      }
      return item;
    });
    setSetupInfoData(newData);
    setEditMode(null); // Return to list view
  };

  const handleSave = () => {
    console.log(`Saving: ${inputValue}`);
    closeModal();
  };

  const handleEmail = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  const renderItem = ({ item }) => {
    if (item.type === 'profile') {
      return (
        <TouchableOpacity style={styles.profileContainer} onPress={() => openModal('setupInfo')}>
          <AntDesign name={item.icon} size={24} color="#555" />
          <Text style={styles.profileText}>{item.text}</Text>
          <AntDesign name="right" size={16} color="#888" />
        </TouchableOpacity>
      );
    } else if (item.type === 'divider' && item.action === 'setupInfo') {
      return (
        <TouchableOpacity style={styles.dividerContainer} onPress={() => openModal('setupInfo')}>
          <Text style={styles.dividerText}>{item.text}</Text>
          <AntDesign name="arrowright" size={20} color="#555" />
        </TouchableOpacity>
      );
    } else if (item.type === 'switch') {
      return (
        <View style={styles.menuItem}>
          <FontAwesome5 name={item.icon} size={20} color="#555" />
          <Text style={styles.menuText}>{item.text}</Text>
          <Switch value={item.isToggled} trackColor={{ false: '#767577', true: '#81b0ff' }} thumbColor={item.isToggled ? '#f4f3f4' : '#f4f3f4'} />
        </View>
      );
    } else if (item.action === 'email') {
      return (
        <TouchableOpacity style={styles.menuItem} onPress={() => handleEmail(item.emailTo)}>
          <FontAwesome5 name={item.icon} size={20} color="#555" />
          <Text style={styles.menuText}>{item.text}</Text>
          <View style={styles.menuValueContainer}>
            <AntDesign name="right" size={16} color="#888" />
          </View>
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity style={styles.menuItem} onPress={() => openModal('input', item)}>
          <FontAwesome5 name={item.icon} size={20} color="#555" />
          <Text style={styles.menuText}>{item.text}</Text>
          <View style={styles.menuValueContainer}>
            {item.value && <Text style={styles.menuValueText}>{item.value}</Text>}
            <AntDesign name="right" size={16} color="#888" />
          </View>
        </TouchableOpacity>
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerIcons}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('Home')}
        >
          <AntDesign name="home" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <AntDesign name="pie-chart" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('Score')}
        >
          <MaterialCommunityIcons name="trophy" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconButtonActive}
          onPress={() => navigation.navigate('Setting')}
        >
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

      <View style={styles.contentBox}>
        <Text style={styles.sectionTitle}>Setting</Text>
        <FlatList
          data={SETTINGS_DATA}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatListContent}
          ListFooterComponent={() => (
            <View style={styles.footerContainer}>
              <Text style={styles.versionText}># version 0.0.0.1</Text>
              <TouchableOpacity style={styles.deleteButton}>
                <AntDesign name="delete" size={20} color="#e53e3e" />
                <Text style={styles.deleteText}>Delete Account</Text>
              </TouchableOpacity>
              <Text style={styles.deleteWarning}>Permanently deleting the account cannot be undone.</Text>
            </View>
          )}
        />
      </View>

      {/* Main Modal (Set up your information) */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          {modalType === 'setupInfo' ? (
            <View style={styles.setupInfoModalContent}>
              {/* แสดงเนื้อหาแก้ไขข้อมูลหากอยู่ในโหมด editMode */}
              {editMode ? (
                <>
                  <Text style={styles.modalTitle}>Edit {editMode.text}</Text>
                  <TextInput
                    label={editMode.text}
                    value={inputValue}
                    onChangeText={setInputValue}
                    style={styles.modalInput}
                    keyboardType={editMode.keyboardType}
                  />
                  <View style={styles.modalButtons}>
                    <Button onPress={() => setEditMode(null)} mode="outlined" style={{ marginRight: 10 }}>Cancel</Button>
                    <Button onPress={handleSaveInfo} mode="contained" buttonColor="#375DFB">Save</Button>
                  </View>
                </>
              ) : (
                <>
                  <Image
                    source={require("../assets/bunny_carrot.png")}
                    style={styles.setupImage}
                  />
                  <Text style={styles.setupTitle}>Set up your information</Text>
                  <Text style={styles.setupSubtitle}>
                    Set up your profile so Calpal can calculate your energy needs.
                  </Text>
                  <View style={styles.infoCard}>
                    {setupInfoData.map((item, index) => (
                      <TouchableOpacity key={index} style={styles.infoItem} onPress={() => handleEditInfo(item)}>
                        <FontAwesome5 name={item.icon} size={20} color="#555" />
                        <Text style={styles.infoText}>{item.text}</Text>
                        <Text style={styles.infoValue}>{item.value}</Text>
                        <AntDesign name="right" size={16} color="#888" />
                      </TouchableOpacity>
                    ))}
                    <Text style={styles.workoutText}>Workout per week</Text>
                  </View>
                  <TouchableOpacity style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Save</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          ) : (
            <View style={styles.regularModalContent}>
              <Text style={styles.modalTitle}>{modalData.text}</Text>
              <TextInput
                label={modalData.inputPlaceholder}
                value={inputValue}
                onChangeText={setInputValue}
                style={styles.modalInput}
                keyboardType={modalData.text === 'Nutritional goals' ? 'default' : 'numeric'}
              />
              <View style={styles.modalButtons}>
                <Button onPress={closeModal} mode="outlined" style={{ marginRight: 10 }}>Cancel</Button>
                <Button onPress={handleSave} mode="contained" buttonColor="#375DFB">Save</Button>
              </View>
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E6FAF7',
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
  contentBox: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    marginHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
  },
  flatListContent: {
    paddingBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  profileText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 15,
    flex: 1,
  },
  menuText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 15,
    flex: 1,
  },
  menuValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuValueText: {
    color: '#888',
    marginRight: 5,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
    marginTop: 10,
  },
  dividerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888',
  },
  arrowIcon: {
    padding: 5,
  },
  footerContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  versionText: {
    color: '#aaa',
    fontSize: 12,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3f2',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    justifyContent: 'center',
  },
  deleteText: {
    color: '#e53e3e',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
  deleteWarning: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 70,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  regularModalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  setupInfoModalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    maxHeight: '90%',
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
  setupImage: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  setupTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  setupSubtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    width: '100%',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    flex: 1,
    marginLeft: 10,
  },
  infoValue: {
    fontSize: 16,
    color: '#888',
    marginRight: 10,
  },
  workoutText: {
    fontSize: 12,
    color: '#888',
    marginTop: 10,
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#81c784',
    paddingVertical: 15,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
});