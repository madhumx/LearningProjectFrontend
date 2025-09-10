// ProductScreen
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
	ActivityIndicator,
	Button,
	Dimensions,
	FlatList,
	Image,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View
} from 'react-native';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const itemWidth = (screenWidth - 40) / numColumns;

export default function ProductScreen({ navigation }) {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [comment, setComment] = useState("")
	const [like, setLike] = useState(false)


	// console.log("heiio")
	console.log(products)
	// console.log(pro);

	const fetchProducts = async () => {
		try {
			const result = await axios.get('http://10.24.197.206:8001/app/api/product/get-products')
			setProducts(result.data);
			// console.log(result.data[0]._id);

			setLoading(false);
			// console.log(result.data[0].imageUrl)
		} catch (err) {
			console.log(err);
		}
	};
	// 192.168.183.173
	useEffect(() => {
		fetchProducts();
	}, []);

	const handleBuy = (item) => {
		console.log('Buying:', item.name);
	};

	const handleAddToCart = async (productId) => {
		const token = await AsyncStorage.getItem('auth_token')
		if (!token) {
			alert('Token is required');
			return;
		}
		console.log(token);



		try {

			const result = await axios.post('http://192.168.144.206:8001/app/api/product/add-cart', {
				productId: productId
			}, {
				headers: {
					Authorization: `Bearer ${token}`,
				}
			});
			// console.log(result.data.products)

			alert('Product added to cart successfully');
		} catch (err) {
			console.log(err);
		}
	};
	// console.log(products[0].imageUrl)


	const handaleComment = async (productId) => {
		const token = await AsyncStorage.getItem('auth_token')
		if (!token) {
			alert("token is required")
			return
		}
		try {
			const result = await axios.post("http://192.168.144.206:8001/app/api/product/comment",
				{
					productId,
					comment
				},
				{
					headers: {
						Authorization: `bearer ${token}`
					}
				}
			)

		}
		catch (err) {
			console.log(err)
		}
	}
const handleLike = async (productId) => {
  console.log("Product ID:", productId);
  
  const token = await AsyncStorage.getItem("auth_token");
  if (!token) {
    alert('Token is required');
    return;
  }

  try {
    const result = await axios.post(
      "http://192.168.144.206:8001/app/api/product/like",
      { productId: productId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // console.log("Response:", result.data);
  } catch (err) {
    console.log("Error:", err.response?.data || err.message);
  }
};

	const renderItem = ({ item }) => (
		<View style={styles.card}>
			<Image source={{ uri: item.imageUrl, cache: 'force-cache' }} style={styles.image} />
			<Text style={styles.name}>{item.name}</Text>
			<Text style={styles.price}>{item.price}</Text>


			<View style={styles.buttonContainer}>
				<TouchableOpacity style={styles.buyButton} onPress={() => handleBuy(item)}>
					<Text style={styles.buttonText}>Buy</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.cartButton} onPress={() => handleAddToCart(item._id)}>
					<Text style={styles.buttonText}>Add to Cart</Text>
				</TouchableOpacity>
			</View>
			<View style={{ flexDirection: "row", gap: 30, marginTop: 10, width: "100%", alignItems: "center", justifyContent: "center" }}>
				<TouchableOpacity style={styles.sendBtn}
					onPress={() => handaleComment(item._id)}>
					<Text>Send</Text>
				</TouchableOpacity>

				<TouchableOpacity style={styles.sendBtn}
					onPress={() => {
						handleLike(item._id)
						setLike(!like)
					}}
				>
					<Text>{like ? "Unlike" : "like"}</Text>
				</TouchableOpacity>
			</View>

		</View>
	);

	return (
		<View style={styles.container}>

			<Text style={styles.header}>All Products</Text>
			<Button
				title="Add Product"
				onPress={() => navigation.navigate('AddProductScreen')}
			/>
			<Button
				title="Go To Cart"
				onPress={() => navigation.navigate('AddToCartScreen')}
			/>


			{loading ? (
				<ActivityIndicator size="large" color="blue" style={{ marginTop: 50 }} />
			) : (
				<FlatList
					data={products}
					keyExtractor={(item, index) => index.toString()}
					renderItem={renderItem}
					numColumns={numColumns}
					columnWrapperStyle={styles.row}
					contentContainerStyle={styles.listContainer}
				/>
			)}


			<View style={styles.commentBoxContiner}>
				<TextInput
					onChangeText={(text) => setComment(text)}
					value={comment}
					placeholder='send a review' style={styles.input}></TextInput>

			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 40,
		backgroundColor: '#fff',
	},
	header: {
		fontSize: 26,
		fontWeight: 'bold',
		alignSelf: 'center',
		marginBottom: 10,
	},
	listContainer: {
		paddingHorizontal: 10,
		paddingBottom: 20,
	},
	row: {
		justifyContent: 'space-between',
	},
	card: {
		width: itemWidth,
		backgroundColor: '#f0f0f0',
		borderRadius: 10,
		marginBottom: 16,
		padding: 10,
		alignItems: 'center',
		elevation: 2,
	},
	image: {
		width: "100%",
		height: 120,
		borderRadius: 8,
		marginBottom: 10,
	},
	name: {
		fontWeight: 'bold',
		fontSize: 14,
		textAlign: 'center',
	},
	price: {
		color: 'green',
		marginTop: 5,
		fontSize: 13,
		marginBottom: 10,
	},
	buttonContainer: {
		flexDirection: 'column',
		gap: 6,
		width: '100%',
	},
	buyButton: {
		backgroundColor: '#007bff',
		paddingVertical: 6,
		borderRadius: 5,
		alignItems: 'center',
	},
	cartButton: {
		backgroundColor: '#28a745',
		paddingVertical: 6,
		borderRadius: 5,
		alignItems: 'center',
		marginTop: 6,
	},
	buttonText: {
		color: '#fff',
		fontSize: 13,
		fontWeight: 'bold',
	},
	commentBoxContiner: {
		flexDirection: "row",
		gap: 5
	},
	input: {
		borderColor: "red",
		borderWidth: 1,
		fontSize: 11, height: 40,
		borderRadius: 5,
		width: 400
	},
	sendBtn: {

		justifyContent: "center",
		alignItems: "center",
	}
});
