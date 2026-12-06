import React from 'react';
import {StatusBar, Text, View, StyleSheet, Image} from 'react-native';

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        elevation: 2,
        padding: 15,
        marginHorizontal: 10,
        marginTop: 10,
    },
    mascot: {
        width: 160,
        height: 160,
        alignSelf: 'center',
        marginTop: 15,
    },
    mascotText: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 5,
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    smallText: {
        fontSize: 13,
        color: 'gray',
    },
    amount: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

const Summary = ({route}) => {
    let mydata = JSON.parse(route.params.datastring);

    let totalIncome = 0;
    for (let i = 0; i < mydata[0].data.length; i++) {
        totalIncome = totalIncome + mydata[0].data[i].amount;
    }

    let totalExpense = 0;
    for (let i = 0; i < mydata[1].data.length; i++) {
        totalExpense = totalExpense + mydata[1].data[i].amount;
    }

    let balance = totalIncome - totalExpense;
    let status = 'Surplus';
    let statusColor = '#1B7A3A';
    let mascotImage = require('./assets/mascot/happy.png');
    let mascotMessage = 'Great job! You are saving money!';
    if (balance < 0) {
        status = 'Deficit';
        statusColor = '#B3261E';
        mascotImage = require('./assets/mascot/worried.png');
        mascotMessage = 'Uh oh... you are spending more than you earn!';
    }

    return (
        <View>
            <StatusBar/>
            <Image source={mascotImage} style={styles.mascot}/>
            <Text style={[styles.mascotText, {color: statusColor}]}>{mascotMessage}</Text>

            <View style={styles.row}>
                <View>
                    <Text style={styles.label}>Total Income</Text>
                    <Text style={styles.smallText}>{mydata[0].data.length} items</Text>
                </View>
                <Text style={[styles.amount, {color: '#1B7A3A'}]}>+${totalIncome.toFixed(2)}</Text>
            </View>

            <View style={styles.row}>
                <View>
                    <Text style={styles.label}>Total Expense</Text>
                    <Text style={styles.smallText}>{mydata[1].data.length} items</Text>
                </View>
                <Text style={[styles.amount, {color: '#B3261E'}]}>-${totalExpense.toFixed(2)}</Text>
            </View>

            <View style={[styles.row, {borderWidth: 2, borderColor: statusColor}]}>
                <Text style={[styles.label, {color: statusColor}]}>{status}</Text>
                <Text style={[styles.amount, {color: statusColor}]}>${Math.abs(balance).toFixed(2)}</Text>
            </View>
        </View>
    );
};

export default Summary;