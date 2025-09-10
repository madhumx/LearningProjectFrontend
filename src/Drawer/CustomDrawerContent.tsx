import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItem, DrawerItemList, } from '@react-navigation/drawer';
import React, { useEffect } from 'react';
import { Alert, Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';


const CustomDrawerContent = (props) => {

    const { profileImage, name, email } = useSelector((state) => state.profile)

    useEffect(() => {
        // Fetch user image or profile data here if needed
    }, []);

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    onPress: () => {
                        props.navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        });
                    },
                },
            ],
            { cancelable: true }
        );
    };

    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingBottom: 0 }}>
                {/* Profile Section */}
                <View style={styles.profileContainer}>
                    {profileImage ?
                        (<Image
                            source={{ uri: profileImage }}
                            style={{ width: 80, height: 80, borderRadius: 40 }}
                        />) :

                        (<Text>No Image</Text>)}

                    <Text style={styles.profileName}>{name}</Text>
                    <Text style={styles.profileEmail}>{email}</Text>

                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => props.navigation.navigate('EditProfile')}
                    >
                        <Ionicons name="create-outline" size={20} color="black" />
                    </TouchableOpacity>
                </View>

                <DrawerItemList {...props} />

                <View style={styles.divider} />
                <Text style={styles.sectionTitle}>More Options</Text>

                <DrawerItem
                    label="Help & Feedback"
                    onPress={() => Alert.alert('Help', 'Contact support@example.com')}
                    icon={({ color, size }) => (
                        <Ionicons name="help-circle-outline" size={size} color={color} />
                    )}
                />
                <DrawerItem
                    label="Visit Website"
                    onPress={() => Linking.openURL('https://example.com')}
                    icon={({ color, size }) => (
                        <Ionicons name="globe-outline" size={size} color={color} />
                    )}
                    labelStyle={{ fontWeight: "200" }}
                />
                <DrawerItem
                    label="Edit Profile"
                    onPress={() => props.navigation.navigate('EditProfile')}
                    icon={({ color, size }) => (
                        <Ionicons name="create-outline" size={size} color={color} />
                    )}
                />
            </DrawerContentScrollView>

            <View style={styles.logoutContainer}>
                <DrawerItem
                    label="Logout"
                    onPress={handleLogout}
                    icon={({ color, size }) => (
                        <Ionicons name="log-out-outline" size={size} color={color} />
                    )}
                    labelStyle={{ fontWeight: '500' }}
                />
            </View>
        </View>
    );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
    profileContainer: {
        alignItems: 'center',
        paddingVertical: 15,
        backgroundColor: '#e0e0e0',
        marginBottom: 10,
        borderRadius: 5,
    },
    profileImage: {
        width: 70,
        height: 70,
        borderRadius: 40,
        marginBottom: 10,
    },
    profileName: {
        fontSize: 16,
        fontWeight: '500',
    },
    profileEmail: {
        fontSize: 12,
        color: '#555',
    },
    divider: {
        height: 1,
        backgroundColor: '#ccc',
        marginVertical: 10,
        marginHorizontal: 15,
    },
    sectionTitle: {
        marginLeft: 20,
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 5,
        color: '#333',
    },
    logoutContainer: {
        borderTopWidth: 1,
        // flexDirection:"row",
        width: "100%",
        borderColor: '#ccc',
        paddingVertical: 0,
        // alignItems:"center",justifyContent:"center"
    },
    editButton: {
        position: 'absolute', // Position it at the top-right corner
        top: 5, // You can adjust this value for positioning
        right: 5, // Position it on the right
        padding: 5,
        // backgroundColor: '#f0f0f0',
        borderRadius: 20,
    },
});
