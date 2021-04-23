import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CreateAccount from '../Screens/CreateAccount';
import CreateAccountWithEmail from '../Screens/CreateAccountWithEmail';
import Login from '../Screens/Login';
import Icon from 'react-native-vector-icons/AntDesign';
import MeetStudio from '../Components/MeetStudio';
import { View } from 'react-native';
import ShopPage from '../Components/ShopPage';
import TabNavigation from '../Navigators/TabNavigation';
import CreatorPackage from '../Components/CreatorPackage';
import StudioTour from '../Components/StudioTour';
import Finised from '../Components/Finised';
import Details from '../Components/Details';
import DetailsBooking from '../Components/DetailsBooking';
import SettingSetting from '../Components/SettingSetting';
import ProfileDetails from '../Components/ProfileDetails';
import Contact from '../Components/Contact';
const AuthStack = createStackNavigator();
const AuthNavigator = ({ navigation }) => {
    return (
        <AuthStack.Navigator screenOptions={{ headerShown: false }}>
            <AuthStack.Screen name={"CreateAccount"} component={CreateAccount} />
            <AuthStack.Screen name={'CreateAccountWithEmail'} component={CreateAccountWithEmail} />
            <AuthStack.Screen name={'Login'} component={Login} />
            <AuthStack.Screen name={'MeetStudio'} component={MeetStudio} />
            <AuthStack.Screen name={'CreatorPackage'} component={CreatorPackage} />
            <AuthStack.Screen name={'StudioTour'} component={StudioTour} />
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
            
            <AuthStack.Screen name={"Contact"} component={Contact} />
            <AuthStack.Screen name={'TabNavigation'} component={TabNavigation} />
            <AuthStack.Screen name={'Details'} component={Details} />
            <AuthStack.Screen name={'DetailsBooking'} component={DetailsBooking} />
            <AuthStack.Screen name={"SettingSetting"} component={SettingSetting} />
            <AuthStack.Screen name={'ProfileDetails'} component={ProfileDetails} />
        </AuthStack.Navigator>
    )
}
export default AuthNavigator