import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function AddToCartScreen({ navigation }) {
	const [cartItems, setCartItems] = useState([]);
	const [loading, setLoading] = useState(true);

	// console.log(cartItems);  // fetchCartItems এর পরে


	const fetchCartItems = async () => {
		const token = await AsyncStorage.getItem('auth_token');
		if (!token) {
			alert('Token is required');
			return;
		}

		try {
			const result = await axios.get('http://192.168.144.206:8001/app/api/product/get-cart', {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});
			// console.log(result.data.products)
			setCartItems(result.data.products);
			setLoading(false);
		} catch (err) {
			console.log(err);
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchCartItems();
	}, []);

	const updateQuantity = async (productId, quantity) => {
		const token = await AsyncStorage.getItem("auth_token");
		if (!token) {
			alert('Token is required');
			return;
		}
		console.log(token);

		try {
			await axios.put(
				"http://192.168.144.206:8001/app/api/product/update-quantity",
				{
					productId: productId,
					quantity: quantity
				},
				{
					headers: {
						Authorization: `Bearer ${token}`
					}
				}
			);

			// alert("Quantity updated successfully!");
			fetchCartItems(); // কার্ট আপডেট দেখানোর জন্য
		} catch (error) {
			console.log("Error updating quantity:", error);
			alert("Something went wrong!");
		}
	};

	const removeItem = async (productId) => {
		const token = await AsyncStorage.getItem("auth_token");
		if (!token) {
			alert('Token is required');
			return;
		}

		try {
			await axios.delete(`http://192.168.144.206:8001/app/api/product/delete/${productId}`, {
				headers: {
					Authorization: `Bearer ${token}`
				},
				// data: {
				// 	productId: productId
				// }
			});

			console.log("Deleting product with id:", productId);

			alert("Item removed from cart!");
			fetchCartItems(); // কার্ট রিফ্রেশ
		} catch (error) {
			console.log("Error removing item:", error);
			alert("Failed to remove item!");
		}
	};

	const renderItem = ({ item }) => (
		<View style={styles.card}>
			<Image source={{ uri: item.productId.imageUrl }} style={styles.image} />
			<View style={styles.info}>
				<Text style={styles.name}>{item.productId.name}</Text>
				<Text style={styles.price}>৳ {item.productId.price}</Text>
				<View style={styles.row}>
					<TouchableOpacity
						style={styles.qtyButton}
						onPress={() => {
							if (item.quantity > 1) {
								updateQuantity(item._id, item.quantity - 1);
							}
						}}
					>
						<Text style={styles.qtyText}>-</Text>
					</TouchableOpacity>

					<Text style={styles.qtyCount}>{item.quantity}</Text>

					<TouchableOpacity
						style={styles.qtyButton}
						onPress={() => updateQuantity(item._id, item.quantity + 1)}
					>
						<Text style={styles.qtyText}>+</Text>
					</TouchableOpacity>
				</View>

				<TouchableOpacity
					style={styles.deleteButton}
					onPress={() => removeItem(item._id)}
				>
					<Text style={styles.deleteText}>Remove</Text>
				</TouchableOpacity>
			</View>
			
		</View>
	);

	return (
		<View style={styles.container}>
			<Text style={styles.header}>🛒 Your Cart</Text>
			<Button
				title="Go back"
				onPress={() => navigation.goBack()}
			/>
			{loading ? (
				<ActivityIndicator size="large" color="blue" />
			) : cartItems.length === 0 ? (
				<Text style={styles.empty}>No items in cart</Text>
			) : (
				<FlatList
					data={cartItems}
					keyExtractor={(item) => item._id}

					renderItem={renderItem}
					contentContainerStyle={{ paddingBottom: 20 }}
				/>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 40,
		paddingHorizontal: 12,
		backgroundColor: '#fff',
	},
	
	header: {
		fontSize: 24,
		fontWeight: 'bold',
		marginBottom: 12,
		alignSelf: 'center',
	},
	empty: {
		textAlign: 'center',
		marginTop: 50,
		fontSize: 16,
		color: 'gray',
	},
	card: {
		flexDirection: 'row',
		backgroundColor: '#f3f3f3',
		marginBottom: 12,
		borderRadius: 10,
		padding: 10,
		elevation: 2,
	},
	image: {
		width: 90,
		height: 90,
		borderRadius: 8,
	},
	info: {
		flex: 1,
		paddingLeft: 12,
	},
	name: {
		fontSize: 16,
		fontWeight: 'bold',
		flexWrap: 'wrap',
	},
	price: {
		fontSize: 14,
		color: 'green',
		marginVertical: 4,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 6,
	},
	qtyButton: {
		backgroundColor: '#ddd',
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 6,
	},
	qtyText: {
		fontSize: 18,
	},
	qtyCount: {
		marginHorizontal: 10,
		fontSize: 16,
	},
	deleteButton: {
		marginTop: 10,
		backgroundColor: '#dc3545',
		paddingVertical: 6,
		paddingHorizontal: 12,
		borderRadius: 6,
		alignSelf: 'flex-start',
	},
	deleteText: {
		color: '#fff',
		fontWeight: 'bold',
	},
	sendBtn: {


	}
});
