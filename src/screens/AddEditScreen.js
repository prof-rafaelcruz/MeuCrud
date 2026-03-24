import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';

import styles from '../styles/styles';

import { createPersonal, updatePersonal } from '../services/peopleCrud';

export default function AddEditScreen({ route, navigation }) {

    const person = route.params?.person;

    const [firstName, setFirstName] = useState(person?.firstName || "");
    const [lastName, setLastName] = useState(person?.lastName || "");
    const [email, setEmail] = useState(person?.email || "");

    async function save() {
        const data = { firstName, lastName, email };

        if (person) {
            await updatePersonal(person.id, data);
        } else {
            await createPersonal(data);
        }

        navigation.goBack();
    }

    return (
        <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
    );
}