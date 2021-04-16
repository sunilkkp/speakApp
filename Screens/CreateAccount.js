import React from 'react';
import { SafeAreaView, View, Text, StatusBar, useColorScheme, TouchableOpacity, ScrollView, Button } from 'react-native';
import { stylesMain } from '../Styles/Style';


const CreateAccount = () => {
    return (
        <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85" }]} >
            <View>
                <Text style={stylesMain.accountTitle}> Create your account </Text>
                <View style={{ justifyContent: "center", flexDirection: "row", marginTop:5 }}>
                    <Text style={[stylesMain.bottomText, {fontFamily:'Montserrat-Thin'}]}>Already have an account?</Text>
                    <TouchableOpacity onPress={() => alert('Please Login')}>
                        <Text style={[stylesMain.bottomText, {fontFamily:'Montserrat-Medium'}]}> Log in</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView >
    )
}
export default CreateAccount
