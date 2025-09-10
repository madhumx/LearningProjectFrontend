import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function RegisterScreen({ navigation, setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!username || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const result = await axios.post(
        'http://10.24.197.206:8001/app/api/enquiry/register',
        { username, email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      console.log('Register Response:', result.data);

      // Save token to AsyncStorage
      await AsyncStorage.setItem('auth_token', result.data.token);

      Alert.alert('Success', 'Register Successful');
      setIsLoggedIn(true);

      // Navigate to Login or Home screen if needed
      // navigation.navigate('HomeScreen');

    } catch (error) {
      console.log('Axios Error:', error.response?.data || error.message);

      // Show backend error message if exists
      let message = 'Server error';
      if (error.response && error.response.data && error.response.data.message) {
        message = error.response.data.message;
      }

      Alert.alert('Register Failed', message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={{ marginVertical: 8 }}>
        <Button title="Register" onPress={handleRegister} />
        <View style={{ height: 12 }} />
        <Button
          title="Go to Login"
          onPress={() => navigation.navigate('LoginScreen')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    alignSelf: 'center',
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 16,
    borderRadius: 5,
    paddingHorizontal: 12,
  },
});
