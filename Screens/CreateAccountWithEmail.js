import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { stylesMain } from '../Styles/Style';


const CreateAccountWithEmail = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [fName, setFname] = useState('')
    const [selectedValue, setSelectedValue] = useState('')
    const [lastName, setLastname] = useState('')

    return (
        <ScrollView style={{ backgroundColor: "#464A85" }}>
            <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85", marginTop: 40, marginBottom:20 }]} >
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
                <View style={stylesMain.Card}>
                    <View style={{ paddingTop: 10 }}>
                        <Text style={{ fontFamily: "Montserrat-Bold", color: "#464A85", fontSize: 18 }}> Create your account</Text>
                        <View style={{ flexDirection: "row", marginLeft: 7 }}>
                            <Text style={stylesMain.acountTitle} >Already have an account?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text style={[stylesMain.acountTitle, { fontFamily: 'Montserrat-Medium' }]}> Log in</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{ padding: 7, marginBottom: 15 }}>
                        <View style={stylesMain.inputBorder}>
                            <TextInput style={stylesMain.emailInput} placeholder="Email" onChangeText={email => setEmail(email)} defaultValue={email} />
                        </View>
                        <View style={stylesMain.inputBorder}>
                            <TextInput style={stylesMain.emailInput} placeholder="Password" onChangeText={password => setPassword(password)} defaultValue={password} />
                        </View>
                        <View style={stylesMain.inputBorder}>
                            <TextInput style={stylesMain.emailInput} placeholder="Confirm Password" onChangeText={confirmPassword => setConfirmPassword(confirmPassword)} defaultValue={confirmPassword} />
                        </View>
                        <View style={stylesMain.inputBorder}>
                            <TextInput style={stylesMain.emailInput} placeholder="First Name" onChangeText={fName => setFname(fName)} defaultValue={fName} />
                        </View>
                        <View style={stylesMain.inputBorder}>
                            <TextInput style={stylesMain.emailInput} placeholder="Last Name" onChangeText={lastName => setLastname(lastName)} defaultValue={lastName} />
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 15 }}>
                            <Text style={{ fontFamily: "Montserrat-Regular", fontSize: 14 }}>Select your country: </Text>
                            <View style={stylesMain.pickerStyle}>
                                <Picker selectedValue={selectedValue} style={{ height: 40, width: 110, alignSelf: "center" }} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                                    <Picker.Item style={stylesMain.pickerText} label=" U. S" value="U. S" />
                                    <Picker.Item style={stylesMain.pickerText} label=" U. K" value="U. K" />
                                </Picker>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={stylesMain.bottonBUtton}>
                    <TouchableOpacity onPress={() => alert('Create Account')}>
                        <Text style={stylesMain.bottmButn}>Create Account</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}
export default CreateAccountWithEmail