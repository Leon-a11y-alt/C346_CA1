import React, {useState} from 'react';
import {StatusBar, Button, Text, TextInput, View, Alert, StyleSheet, TouchableOpacity, Image, ScrollView} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import MascotPopup from './components/MascotPopup';

const styles = StyleSheet.create({
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginHorizontal: 10,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        marginHorizontal: 10,
        padding: 8,
    },
    buttonRow: {
        flexDirection: 'row',
    },
    buttonBox: {
        flex: 1,
        margin: 10,
    },
    photoButton: {
        backgroundColor: '#F2C14E',
        marginHorizontal: 10,
        marginTop: 5,
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    photoButtonText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#0B5D3F',
    },
    photo: {
        width: 150,
        height: 150,
        borderRadius: 10,
        marginTop: 10,
        alignSelf: 'center',
    },
});

const formatDate = (d) => {
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + month + '-' + day;
};

const pickPhoto = async (setPhoto) => {
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
    });
    if (!result.canceled) {
        setPhoto(result.assets[0].uri);
    }
};

const Add = ({navigation, route}) => {
    const [type, setType] = useState('Income');
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(formatDate(new Date()));
    const [showPicker, setShowPicker] = useState(false);
    const [note, setNote] = useState('');
    const [photo, setPhoto] = useState('');
    const [showPopup, setShowPopup] = useState(false);

    const setData = async (value) => {
        await AsyncStorage.setItem('expensedata', value);
        setShowPopup(true);
    };

    return (
        <ScrollView>
            <StatusBar/>
            <MascotPopup visible={showPopup}
                         image={require('./assets/mascot/excited.png')}
                         message={'Oink! ' + type + ' added!'}
                         onClose={() => {
                             setShowPopup(false);
                             navigation.navigate('Home');
                         }}/>

            <Text style={styles.label}>Type:</Text>
            <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
                <Picker.Item label='Income' value='Income'/>
                <Picker.Item label='Expense' value='Expense'/>
            </Picker>

            <Text style={styles.label}>Description:</Text>
            <TextInput style={styles.input} maxLength={30} onChangeText={(text) => setDesc(text)}/>

            <Text style={styles.label}>Amount ($):</Text>
            <TextInput style={styles.input} keyboardType='numeric' onChangeText={(text) => setAmount(text)}/>

            <Text style={styles.label}>Date:</Text>
            <TouchableOpacity style={styles.input} onPress={() => setShowPicker(true)}>
                <Text>{date}  📅</Text>
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    value={new Date(date)}
                    mode='date'
                    onValueChange={(event, selectedDate) => {
                        setShowPicker(false);
                        setDate(formatDate(selectedDate));
                    }}
                    onDismiss={() => setShowPicker(false)}
                />
            )}

            <Text style={styles.label}>Note (optional):</Text>
            <TextInput style={styles.input} maxLength={50} onChangeText={(text) => setNote(text)}/>

            <Text style={styles.label}>Photo (optional):</Text>
            <TouchableOpacity style={styles.photoButton} onPress={() => pickPhoto(setPhoto)}>
                <Text style={styles.photoButtonText}>📷 Choose Photo</Text>
            </TouchableOpacity>
            {photo !== '' && <Image source={{uri: photo}} style={styles.photo}/>}

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button title='Submit' color='#0B5D3F'
                            onPress={() => {
                                let amountNum = parseFloat(amount);
                                if (desc.trim() == '') {
                                    Alert.alert('Please enter a description');
                                } else if (isNaN(amountNum) || amountNum <= 0) {
                                    Alert.alert('Please enter an amount above 0');
                                } else {
                                    let mydata = JSON.parse(route.params.datastring);
                                    let item = {key: desc, amount: amountNum, date: date, note: note, photo: photo};
                                    let indexnum = 1;
                                    if (type == 'Income') {
                                        indexnum = 0;
                                    }
                                    mydata[indexnum].data.push(item);
                                    let stringdata = JSON.stringify(mydata);
                                    setData(stringdata);
                                }
                            }}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

export default Add;
export {formatDate, pickPhoto};
