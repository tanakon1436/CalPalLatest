import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { TextInput, Button, Checkbox } from 'react-native-paper';
import { FontAwesome5, AntDesign } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient'; // เพิ่ม import ส่วนนี้

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <LinearGradient
      colors={['#168372','#fff']} // ไล่เฉดสีจากบนลงล่าง
      style={styles.container}
    >
      <View style={styles.card}>
        <Image 
          source={require('../assets/loginlogo.png')} // ปรับ path ให้ถูกต้อง
          style={styles.image} 
        />
        <View style={styles.cardContent}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your email and password to log in</Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            left={<TextInput.Icon icon="email" />}
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            mode="outlined"
            style={styles.input}
            right={<TextInput.Icon icon="eye" />}
          />

          <View style={styles.row}>
            <View style={styles.rememberMeContainer}>
              <Checkbox
                status={rememberMe ? 'checked' : 'unchecked'}
                onPress={() => setRememberMe(!rememberMe)}
              />
              <Text>Remember me</Text>
            </View>
            <TouchableOpacity onPress={() => console.log('Forgot Password pressed')}>
              <Text style={styles.forgotPassword}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <Button 
            mode="contained" 
            onPress={() => console.log('Login pressed')}
            style={styles.button}
            labelStyle={styles.buttonText}
          >
            Log In
          </Button>

          <Text style={styles.orLoginWith}>Or login with</Text>

          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialIcon}>
              <AntDesign name="google" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <FontAwesome5 name="facebook" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <AntDesign name="apple1" size={24} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}>
              <AntDesign name="mobile1" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          <View style={styles.signupContainer}>
            <Text>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.signupLink}> Sign Up</Text>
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
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 50,
  },
  cardContent: {
  backgroundColor: 'rgba(255, 255, 255, 0.7)', // ใช้ rgba แทน opacity
  width: '100%',
  padding: 20,
  borderRadius: 20,
  alignItems: 'center',
  marginTop: -7,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  forgotPassword: {
    color: '#007AFF',
  },
  button: {
    width: '100%',
    borderRadius: 25,
    backgroundColor: '#375DFB',
    paddingVertical: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  orLoginWith: {
    marginVertical: 20,
    color: '#888',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  socialIcon: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  signupContainer: {
    flexDirection: 'row',
  },
  signupLink: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
