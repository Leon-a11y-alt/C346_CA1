import React, {useState} from 'react';
import {StatusBar, Button, Text, TextInput, View, Alert, StyleSheet, TouchableOpacity, Image, ScrollView} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {formatDate, pickPhoto} from './Add';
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
        flex: 1,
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

const Edit = ({navigation, route}) => {
    const [desc, setDesc] = useState(route.params.key);
    const [amount, setAmount] = useState(String(route.params.amount));
    const [date, setDate] = useState(route.params.date);
    const [note, setNote] = useState(route.params.note);
    const [photo, setPhoto] = useState(route.params.photo);
    const [showPicker, setShowPicker] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [popupImage, setPopupImage] = useState(require('./assets/mascot/happy.png'));
    const [popupMessage, setPopupMessage] = useState('');

    let indexnum = 1;
    if (route.params.type == 'Income') {
        indexnum = 0;
    }

    const setData = async (value) => {
        await AsyncStorage.setItem('expensedata', value);
        setShowPopup(true);
    };

    return (
        <ScrollView>
            <StatusBar/>
            <MascotPopup visible={showPopup}
                         image={popupImage}
                         message={popupMessage}
                         onClose={() => {
                             setShowPopup(false);
                             navigation.navigate('Home');
                         }}/>

            <Text style={styles.label}>Type: {route.params.type}</Text>

            <Text style={styles.label}>Description:</Text>
            <TextInput style={styles.input} value={desc} maxLength={30} onChangeText={(text) => setDesc(text)}/>

            <Text style={styles.label}>Amount ($):</Text>
            <TextInput style={styles.input} value={amount} keyboardType='numeric' onChangeText={(text) => setAmount(text)}/>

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
            <TextInput style={styles.input} value={note} maxLength={50} onChangeText={(text) => setNote(text)}/>

            <Text style={styles.label}>Photo (optional):</Text>
            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.photoButton} onPress={() => pickPhoto(setPhoto)}>
                    <Text style={styles.photoButtonText}>📷 Change Photo</Text>
                </TouchableOpacity>
                {photo !== '' && (
                    <TouchableOpacity style={styles.photoButton} onPress={() => setPhoto('')}>
                        <Text style={styles.photoButtonText}>✖ Remove Photo</Text>
                    </TouchableOpacity>
                )}
            </View>
            {photo !== '' && <Image source={{uri: photo}} style={styles.photo}/>}

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button title='Save' color='#0B5D3F'
                            onPress={() => {
                                let amountNum = parseFloat(amount);
                                if (desc.trim() == '') {
                                    Alert.alert('Please enter a description');
                                } else if (isNaN(amountNum) || amountNum <= 0) {
                                    Alert.alert('Please enter an amount above 0');
                                } else {
                                    let mydata = JSON.parse(route.params.datastring);
                                    let item = mydata[indexnum].data[route.params.index];
                                    item.key = desc;
                                    item.amount = amountNum;
                                    item.date = date;
                                    item.note = note;
                                    item.photo = photo;
                                    let stringdata = JSON.stringify(mydata);
                                    setPopupImage(require('./assets/mascot/happy.png'));
                                    setPopupMessage('Changes saved!');
                                    setData(stringdata);
                                }
                            }}
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button title='Delete' color='#B3261E'
                            onPress={() => {
                                Alert.alert('Are you sure?', 'This item will be deleted.',
                                    [{text: 'Yes', onPress: () => {
                                            let mydata = JSON.parse(route.params.datastring);
                                            mydata[indexnum].data.splice(route.params.index, 1);
                                            let stringdata = JSON.stringify(mydata);
                                            setPopupImage(require('./assets/mascot/sad.png'));
                                            setPopupMessage('Item deleted. Bye bye!');
                                            setData(stringdata);
                                        }},
                                        {text: 'No'}]);
                            }}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

export default Edit;
