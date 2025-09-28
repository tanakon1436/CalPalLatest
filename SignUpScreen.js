import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const SignUpScreen = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('18/03/2024');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <LinearGradient
      colors={['#168372', '#4B88D6', '#E6F0F6']} // ไล่สีเข้ม → กลาง → อ่อน
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <TouchableOpacity 
        onPress={() => navigation.goBack()} 
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      <View style={styles.card}>

        <View style={styles.cardContent}>
          <Text style={styles.title}>Sign Up</Text>
          <Text style={styles.subtitle}>Create an account to continue!</Text>

          <TextInput label="First Name" value={firstName} onChangeText={setFirstName} mode="outlined" style={styles.input} />
          <TextInput label="Last Name" value={lastName} onChangeText={setLastName} mode="outlined" style={styles.input} />
          <TextInput label="Email" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} left={<TextInput.Icon icon="email" />} />
          <TextInput label="Date of Birth" value={dob} onChangeText={setDob} mode="outlined" style={styles.input} right={<TextInput.Icon icon="calendar" />} />
          <TextInput label="Phone" value={phone} onChangeText={setPhone} mode="outlined" style={styles.input} />
          <TextInput label="Password" value={password} onChangeText={setPassword} secureTextEntry mode="outlined" style={styles.input} right={<TextInput.Icon icon="eye" />} />

          <Button 
            mode="contained" 
            onPress={() => console.log('Register pressed')}
            style={styles.button}
            labelStyle={styles.buttonText}
          >
            Register
          </Button>

          <View style={styles.loginContainer}>
            <Text>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}> Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
  },
  backButton: {
    paddingLeft: 20,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  card: {
    flex: 1,
    width: '100%',
    borderRadius: 20,
    alignItems: 'center',
    paddingTop: 0, 
    overflow: 'hidden', // ตัดขอบส่วนเกินของรูป
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)', 
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    width: '100%',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    marginBottom: 10,
  },
  button: {
    width: '100%',
    borderRadius: 25,
    backgroundColor: '#375DFB',
    paddingVertical: 10,
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  loginLink: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default SignUpScreen;
