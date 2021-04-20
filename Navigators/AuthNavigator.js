import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CreateAccount from '../Screens/CreateAccount';
import CreateAccountWithEmail from '../Screens/CreateAccountWithEmail';
import Login from '../Screens/Login';
import MeetStudio from '../Components/MeetStudio';
import Icon from 'react-native-vector-icons/AntDesign';
import Details from '../Components/Details';
import Finised from '../Components/Finised';
import { View } from 'react-native';
import DetailsBooking from '../Components/DetailsBooking';
import StudioTour from '../Components/StudioTour';

const AuthStack = createStackNavigator();
const AuthNavigator = ({ navigation }) => {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name={"CreateAccount"} component={CreateAccount} />
            <AuthStack.Screen name={'CreateAccountWithEmail'} component={CreateAccountWithEmail} />
            <AuthStack.Screen name={'Login'} component={Login} />
            <AuthStack.Screen name={'MeetStudio'} component={MeetStudio} />
            <AuthStack.Screen name={'Details'} component={Details} />
            <AuthStack.Screen options={{
                headerShown: true,
                title: null,
                headerTintColor: '#fff',
                headerStyle: {
                    backgroundColor: '#464A85',
                    elevation: 0,
                    shadowOpacity: 0
                },
                headerLeft: () =>  ( 
                    <View style={{marginLeft:20, paddingTop:15}}>
                        <Icon name="arrowleft" size={30} onPress={() => navigation.goBack(null)} color="#fff" /> 
                    </View>
                ),
            }}
                name={'Finised'} component={Finised}
            />
            <AuthStack.Screen name={'DetailsBooking'} component={DetailsBooking} />
            <AuthStack.Screen name={'StudioTour'} component={StudioTour} />
        </AuthStack.Navigator>
    )
}
export default AuthNavigator