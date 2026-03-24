import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import styles from '../styles/styles';
import { getPeople, deletePersonal } from '../services/peopleCrud';

export default function HomeScreen({ navigation }) {

    const [people, setPeople] = useState([]);

    async function loadPeople() {
        const data = await getPeople();

        setPeople(data);
    }

    useEffect(() => {
        loadPeople();
    }, []);

    return (
        <View style={styles.container}>
            <FlatList
                data={people}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <CardPersonal
                        item={item}
                        navigation={navigation}
                        reflesh={loadPeople}
                    />
                )}
                contentContainerStyle={styles.listContainer}
            />
            <TouchableOpacity
                style={styles.floatingButton}
                onPress={() => navigation.navigate('AddEdit')}
            >
                <MaterialIcons name="add" size={30} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}


function CardPersonal({ item, navigation, reflesh }) {

    return (
        <View style={styles.listItem}>
            <View>
                <Text style={styles.listText}>{item.firstName} {item.lastName}</Text>
                <Text style={styles.listSubText}>{item.email}</Text>
            </View>
            <View style={styles.iconRow}>
                <TouchableOpacity onPress={() => navigation.navigate('AddEdit', { person: item })}>
                <MaterialIcons name="edit" size={24} color="#007BFF" style={styles.icon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={async () => {
                    await deletePersonal(item.id);
                    reflesh();
                }}>
                    <MaterialIcons name="delete" size={24} color="#FF0000" style={styles.icon} />
                </TouchableOpacity>
            </View>
        </View>
    );
}