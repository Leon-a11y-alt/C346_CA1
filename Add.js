import React, {useState} from 'react';
import {StatusBar, Button, Text, TextInput, View, Alert, StyleSheet, TouchableOpacity} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
});

const formatDate = (d) => {
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + month + '-' + day;
};

const Add = ({navigation, route}) => {
    const [type, setType] = useState('Income');
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(formatDate(new Date()));
    const [showPicker, setShowPicker] = useState(false);
    const [note, setNote] = useState('');

    const setData = async (value) => {
        await AsyncStorage.setItem('expensedata', value);
        navigation.navigate('Home');
    };

    return (
        <View>
            <StatusBar/>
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
                                    let item = {key: desc, amount: amountNum, date: date, note: note, photo: ''};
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
        </View>
    );
};

export default Add;
export {formatDate};