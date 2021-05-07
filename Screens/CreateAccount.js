import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, ScrollView, Platform} from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import MatIcon from 'react-native-vector-icons/MaterialIcons';

Icon.loadFont();
MatIcon.loadFont();

const CreateAccount = ({ navigation }) => {

    const goNextButton = () => {
        navigation.navigate('CreateAccountWithEmail')
    }
    return (
        <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85" }]} >
            <View style={{ marginBottom: 60, marginTop:20}}>
                <Image source={require('../assets/logo.png')} />
            </View>
            <View style={{ marginBottom: 25 }}>
                <Text style={stylesMain.accountTitle}> Create your account </Text>
                <View style={{ justifyContent: "center", flexDirection: "row", marginTop: 5 }}>
                    <Text style={[stylesMain.bottomText, { fontFamily: 'Montserrat-Thin' }]}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={[stylesMain.bottomText, { fontFamily: 'Montserrat-Medium' }]}> Log in</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={stylesMain.yellowButtton}>
                <TouchableOpacity onPress={goNextButton}>
                    <Text style={stylesMain.buttonText}>Continue with email</Text>
                </TouchableOpacity>
            </View>
            <View style={[Platform.OS === 'android' ?{display:'none'}:stylesMain.yellowButtton2]}>
                <Icon name="apple1" style={{ marginRight: 5 }} size={18} color="#F6F6F6" />
                <TouchableOpacity>
                    <Text style={[stylesMain.buttonText, { color: "#F6F6F6" }]}>Continue with Apple</Text>
                </TouchableOpacity>
            </View>
            <View style={stylesMain.yellowButtton2}>
                <Image style={{ marginRight: 5, marginTop: 2 }} source={require('../assets/google.png')} />
                <TouchableOpacity>
                    <Text style={[stylesMain.buttonText, { color: "#F6F6F6" }]}>Continue with Google</Text>
                </TouchableOpacity>
            </View>
            <View style={[stylesMain.yellowButtton2, { marginBottom: 30 }]}>
                <MatIcon name="facebook" style={{ marginRight: 5 }} size={18} color="#F6F6F6" />
                <TouchableOpacity>
                    <Text style={[stylesMain.buttonText, { color: "#F6F6F6" }]}>Continue with Facebook</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView >
    )
}
export default CreateAccount
