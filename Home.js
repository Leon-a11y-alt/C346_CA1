import React from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {datasource} from './Data';

const styles = StyleSheet.create({
    headerText: {
        fontSize: 20,
        margin: 10,
        padding: 6,
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        padding: 10,
        marginHorizontal: 10,
        marginBottom: 5,
    },
    descText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    smallText: {
        fontSize: 13,
        color: 'gray',
    },
    amountText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

const Home = ({navigation}) => {

    const renderItem = ({item,index, section}) => {
        let sign = '-';
        if (section.title == 'Income') {
            sign = '+';
        }
        return (
            <TouchableOpacity style={styles.row}
                              onPress={() => {
                                  navigation.navigate('Edit', {
                                      index: index,
                                      type: section.title,
                                      key: item.key,
                                      amount: item.amount,
                                      date: item.date,
                                      note: item.note,
                                  });
                              }}>
                <View>
                    <Text style={styles.descText}>{item.key}</Text>
                    <Text style={styles.smallText}>{item.date}</Text>
                    <Text style={styles.smallText}>{item.note}</Text>
                </View>
                <Text style={[styles.amountText, {color: section.bgcolor}]}>
                    {sign}${item.amount.toFixed(2)}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{flex: 1}}>
            <StatusBar/>
            <Text></Text>
            <Button title='Add Item' onPress={() => {navigation.navigate('Add')}}/>
            <Button title='Summary' onPress={() => {navigation.navigate('Summary')}}/>
            <SectionList sections={datasource} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor}}) => (
                             <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>{title}</Text>
                         )}/>
        </View>
    );
};

export default Home;