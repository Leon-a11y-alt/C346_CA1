import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from './Home';
import Add from './Add';
import Edit from './Edit';
import Summary from './Summary';

const Stack = createNativeStackNavigator();

const Navigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{
                headerStyle: {backgroundColor: '#0B5D3F'},
                headerTintColor: 'white',
                headerTitleStyle: {fontWeight: 'bold'},
                contentStyle: {backgroundColor: '#F5F1E6'},
            }}>
                <Stack.Screen name='Home' component={Home} options={{headerShown: false}}/>
                <Stack.Screen name='Add' component={Add} options={{title: 'Add Item'}}/>
                <Stack.Screen name='Edit' component={Edit} options={{title: 'Edit Item'}}/>
                <Stack.Screen name='Summary' component={Summary} options={{title: 'Summary'}}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default Navigation;