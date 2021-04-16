import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CreateAccount from '../Screens/CreateAccount';
import CreateAccountWithEmail from '../Screens/CreateAccountWithEmail';
import Login from '../Screens/Login';
import MeetStudio from '../Components/MeetStudio';

const AuthStack = createStackNavigator();
const AuthNavigator = ({ navigation }) => {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name={"CreateAccount"} component={CreateAccount} />
            <AuthStack.Screen name={'CreateAccountWithEmail'} component={CreateAccountWithEmail} />
            <AuthStack.Screen name={'Login'} component={Login} />
            <AuthStack.Screen name={'MeetStudio'} component={MeetStudio} />
        </AuthStack.Navigator>
    )
}
export default AuthNavigator