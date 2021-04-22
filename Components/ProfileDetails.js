import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';


const ProfileDetails = ({ navigation }) => {
    return (
        <ScrollView style={{ backgroundColor: "#fff" }}>
            <SafeAreaView style={[stylesMain.container]} >
                <View style={stylesMain.container}>
                    <Text>Hello ssssssssss</Text>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}

export default ProfileDetails