import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { stylesMain } from '../Styles/Style';


const CreateAccountWithEmail = () => {
    return (
        <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85" }]} >
            <View style={{marginBottom:40}}>
                <Image source={require('../assets/logo.png')}  />
            </View>
            <View>
                <Text> Create Account with email</Text>
            </View>
        </SafeAreaView>
    )
}
export default CreateAccountWithEmail