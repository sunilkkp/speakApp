import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { stylesMain } from '../Styles/Style';


const CreateAccount = () => {
    return (
        <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85" }]} >
            <View style={{marginBottom:70}}>
                <Image source={require('../assets/logo.png')}  />
            </View>
            <View style={{marginBottom:25}}>
                <Text style={stylesMain.accountTitle}> Create your account </Text>
                <View style={{ justifyContent: "center", flexDirection: "row", marginTop:5 }}>
                    <Text style={[stylesMain.bottomText, {fontFamily:'Montserrat-Thin'}]}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => alert('Please Login')}>
                        <Text style={[stylesMain.bottomText, {fontFamily:'Montserrat-Medium'}]}> Log in</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={stylesMain.yellowButtton}>
                <TouchableOpacity>
                    <Text style={{alignSelf:"center", fontFamily:"Montserrat-Bold", color:"#464A85", fontSize:14}}>Continue with email</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView >
    )
}
export default CreateAccount
