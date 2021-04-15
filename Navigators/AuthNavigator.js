import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CreateAccount from '../Screens/CreateAccount';

const AuthStack = createStackNavigator();
const AuthNavigator = ({ navigation }) => {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name={"CreateAccount"} component={CreateAccount} />
        </AuthStack.Navigator>
    )
}
export default AuthNavigator