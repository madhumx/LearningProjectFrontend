import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';


export default function LoginScreen({ navigation, setIsLoggedIn }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const handleLogin = async () => {

		const token = await AsyncStorage.getItem('auth_token')
		if (!email || !password) {
			Alert.alert('Error', 'Please fill in both fields');
			return;
		}
		try {
			const result = await axios.post('http://10.24.197.206:8001/app/api/enquiry/login', {
				email,
				password,

			},
				{
					headers: {
						'Content-Type': 'application/json',
						
					},
				}
			);

			console.log(result.data);


			Alert.alert('Success', 'Login Successfull');
			setIsLoggedIn(true);
		} catch (error) {
			console.log(error);
			Alert.alert('Login Failed', 'Invalid credentials or server error');
		}
	};

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Login</Text>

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
			<View style={{gap:12}}>
				<Button title="Login" onPress={
					()=>{
						handleLogin()
					navigation.navigate("/ProductScreen")
					}

				} />
				<Button
					title="Go to Register"
					onPress={() => navigation.navigate('RegisterScreen')}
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
		backgroundColor: '#fff'
	},
	title: {
		fontSize: 28,
		fontWeight: 'bold',
		marginBottom: 24,
		alignSelf: 'center'
	},
	input: {
		height: 48,
		borderColor: '#ccc',
		borderWidth: 1,
		marginBottom: 16,
		borderRadius: 5,
		paddingHorizontal: 12
	}
});
