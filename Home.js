import React, {useState} from 'react';
import {StatusBar, SectionList, StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';
import {datasource} from './Data';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F1E6',
    },
    banner: {
        backgroundColor: '#0B5D3F',
        paddingTop: 45,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    bannerMascot: {
        width: 110,
        height: 110,
    },
    thumbnail: {
        width: 50,
        height: 50,
        borderRadius: 8,
        marginRight: 10,
    },
    cardLeft: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    appTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#F2C14E',
    },
    balanceLabel: {
        fontSize: 14,
        color: 'white',
        marginTop: 10,
    },
    balanceText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    buttonRow: {
        flexDirection: 'row',
        margin: 10,
    },
    goldButton: {
        flex: 1,
        backgroundColor: '#F2C14E',
        padding: 12,
        margin: 5,
        borderRadius: 10,
        alignItems: 'center',
    },
    goldButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0B5D3F',
    },
    headerText: {
        fontSize: 18,
        marginHorizontal: 10,
        marginTop: 10,
        marginBottom: 5,
        padding: 6,
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        borderRadius: 8,
        overflow: 'hidden',
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        marginHorizontal: 10,
        marginBottom: 8,
        borderRadius: 10,
        borderLeftWidth: 6,
        elevation: 2,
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

    const [mydata, setMydata] = useState(datasource);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem('expensedata');
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    getData();

    let totalIncome = 0;
    for (let i = 0; i < mydata[0].data.length; i++) {
        totalIncome = totalIncome + mydata[0].data[i].amount;
    }
    let totalExpense = 0;
    for (let i = 0; i < mydata[1].data.length; i++) {
        totalExpense = totalExpense + mydata[1].data[i].amount;
    }
    let balance = totalIncome - totalExpense;
    let balanceSign = '';
    if (balance < 0) {
        balanceSign = '-';
    }

    const renderItem = ({item, index, section}) => {
        let sign = '-';
        if (section.title == 'Income') {
            sign = '+';
        }
        return (
            <TouchableOpacity style={[styles.card, {borderLeftColor: section.bgcolor}]}
                              onPress={() => {
                                  let datastr = JSON.stringify(mydata);
                                  navigation.navigate('Edit', {
                                      datastring: datastr,
                                      index: index,
                                      type: section.title,
                                      key: item.key,
                                      amount: item.amount,
                                      date: item.date,
                                      note: item.note,
                                      photo: item.photo,
                                  });
                              }}>
                <View style={styles.cardLeft}>
                    {item.photo !== '' && <Image source={{uri: item.photo}} style={styles.thumbnail}/>}
                    <View>
                        <Text style={styles.descText}>{item.key}</Text>
                        <Text style={styles.smallText}>{item.date}</Text>
                        {item.note !== '' && <Text style={styles.smallText}>{item.note}</Text>}
                    </View>
                </View>
                <Text style={[styles.amountText, {color: section.bgcolor}]}>
                    {sign}${item.amount.toFixed(2)}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <View style={styles.banner}>
                <View>
                    <Text style={styles.appTitle}>Piggy Bank</Text>
                    <Text style={styles.balanceLabel}>Current balance</Text>
                    <Text style={styles.balanceText}>{balanceSign}${Math.abs(balance).toFixed(2)}</Text>
                </View>
                <Image source={require('./assets/mascot/mascot.png')} style={styles.bannerMascot}/>
            </View>
            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.goldButton} onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate('Add', {datastring: datastr});
                }}>
                    <Text style={styles.goldButtonText}>+ Add Item</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.goldButton} onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate('Summary', {datastring: datastr});
                }}>
                    <Text style={styles.goldButtonText}>Summary</Text>
                </TouchableOpacity>
            </View>
            <SectionList sections={mydata} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor}}) => (
                             <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>{title}</Text>
                         )}/>
        </View>
    );
};

export default Home;
