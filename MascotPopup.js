import React from 'react';
import {Modal, View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    box: {
        backgroundColor: '#F5F1E6',
        width: '80%',
        padding: 20,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: '#F2C14E',
        alignItems: 'center',
    },
    mascot: {
        width: 150,
        height: 150,
    },
    message: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#0B5D3F',
        textAlign: 'center',
        marginVertical: 10,
    },
    okButton: {
        backgroundColor: '#0B5D3F',
        paddingVertical: 10,
        paddingHorizontal: 40,
        borderRadius: 10,
    },
    okText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
});

const MascotPopup = ({visible, image, message, onClose}) => {
    return (
        <Modal visible={visible} transparent={true} animationType='fade'>
            <View style={styles.background}>
                <View style={styles.box}>
                    <Image source={image} style={styles.mascot}/>
                    <Text style={styles.message}>{message}</Text>
                    <TouchableOpacity style={styles.okButton} onPress={onClose}>
                        <Text style={styles.okText}>OK</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default MascotPopup;
