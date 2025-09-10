import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Button, Image, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

export default function AddProductScreen({ navigation }) {
	const [name, setName] = useState('');
	const [image, setImage] = useState(null);
	const [price, setPrice] = useState('');
	const [description, setDescription] = useState('');

	const pickImageFromGallery = async () => {
		const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (status !== 'granted') {
			Alert.alert('Permission Denied', 'Gallery access is needed');
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.Images,
			quality: 1,
			base64: false,
		});

		if (!result.canceled) {
			setImage(result.assets[0].uri);
		}
	};

	const handleAddProduct = async () => {
		if (!name || !image || !price || !description) {
			alert('Please Fill all fields');
			return;
		}

		const token = await AsyncStorage.getItem('auth_token')
		if (!token) {
			alert('Token is required');
			return;
		}

		// const formData = new FormData();
		// formData.append('name', name)
		// formData.append('price', price)
		// formData.append('description', description)

		const formData = new FormData();
		formData.append('name', name)
		formData.append('price', price)
		formData.append('description', description),
			formData.append('image', {
				uri: image,
				type: 'image/jpeg',
				name: 'product.jpg'
			});


		try {
			const result = await axios.post('http://192.168.144.206:8001/app/api/product/add-products',
				formData,
				{
					headers: {
						'Content-Type': 'multipart/form-data',
						Authorization: `Bearer ${token}`
					}
				}
			)
			console.log(result.data)
			alert('Product added Successfil');
		} catch (err) {
			console.log(err);
		}
	};

	return (
		<ScrollView contentContainerStyle={styles.container}>
			<Text style={styles.title}>Add Product</Text>
			<Button
				title="Go Back"
				onPress={() => navigation.goBack()}
			/>

			{image && (
				<Image source={{ uri: image }} style={{ width: '100%', height: 220, marginVertical: 10 }} />
			)}
			<Button title="Pick Image from Gallery" onPress={pickImageFromGallery} />

			<TextInput
				style={styles.input}
				placeholder="Product Name"
				value={name}
				onChangeText={setName}
			/>
			<TextInput
				style={styles.input}
				placeholder="Product Price"
				value={price}
				onChangeText={setPrice}
				keyboardType="numeric"
			/>

			<TextInput
				style={[styles.input, styles.textArea]}
				placeholder="Product Description"
				value={description}
				onChangeText={setDescription}
			// multiline
			// numberOfLines={4}
			/>

			<Button title="Add Product" onPress={handleAddProduct} />
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 20,
		paddingTop: 60,
		backgroundColor: '#fff',
		flexGrow: 1,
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
	textArea: {
		height: 100,
		textAlignVertical: 'top',
	},
});
