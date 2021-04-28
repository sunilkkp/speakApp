import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { stylesMain } from '../Styles/Style';
import CheckBox from '@react-native-community/checkbox';


const Login = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [toggleCheckBox, setToggleCheckBox] = useState(false)
    const [password, setPassword] = useState('')

    return (
        <ScrollView style={{ backgroundColor: "#464A85" }}>
            <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85", marginTop: 50 }]} >
                <View style={{ marginBottom: 40, flexDirection: "row" }}>
                    <View style={{ alignSelf: "flex-start", justifyContent: "flex-start", alignItems: "flex-start", width: "25%" }}>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Image source={require('../assets/right.png')} />
                        </TouchableOpacity>
                    </View>
                    <View style={{ width: '55%' }}>
                        <Image source={require('../assets/logo.png')} />
                    </View>
                </View>
                <View style={{ width: "75%", marginTop: 50 }}>
                    <Text style={{ color: "#F6F6F6", fontFamily: "Montserrat-Bold", marginBottom: 30 }}>Log in</Text>
                    <View style={[stylesMain.inputBorder, { borderBottomColor: "#9395B6" }]}>
                        <TextInput style={stylesMain.emailInput} placeholderTextColor='#9395B6' placeholder=" Email" onChangeText={email => setEmail(email)} defaultValue={email} />
                    </View>
                    <View style={{ marginTop: 20 }}>
                        <View style={[stylesMain.inputBorder, { borderBottomColor: "#9395B6" }]}>
                            <TextInput style={stylesMain.emailInput} placeholderTextColor='#9395B6' placeholder="Password" onChangeText={password => setPassword(password)} defaultValue={password} />
                        </View>
                    </View>
                    <View style={stylesMain.checkBox}>
                        <CheckBox disabled={false} value={toggleCheckBox} onValueChange={(newValue) => setToggleCheckBox(newValue)} tintColors='#9395B6' />
                        <Text style={stylesMain.boxTitle}>Remember me</Text>
                    </View>
                    <View style={[stylesMain.bottonLogin,{marginBottom:15}]}>
                        <TouchableOpacity onPress={() => navigation.navigate('MeetStudio')}>
                            <Text style={stylesMain.bottmButn}>Log in</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}

export default Login