import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome';

FontAwesome5.loadFont();

const Setting = ({navigation}) => {
       const windowWidth = Dimensions.get('window').width;
    return(
        <SafeAreaView style={[stylesMain.mainContent,{ backgroundColor:'#fff'}]} >
             <ScrollView style={[stylesMain.scrollView1,{paddingHorizontal: 25}]}>
                <View style={{flex:0.5, paddingBottom:40 }}>
                    <Text style={[stylesMain.heading1, { paddingTop:15}]}>Settings</Text>
                </View>
                <TouchableOpacity  style={[stylesMain.settingboxStyle,{width:windowWidth/1.14, marginBottom:20}]}>
                    <Text style={[stylesMain.subHeading3, {textAlignVertical:'center'}]}>Review</Text>
                    <FontAwesome5 style={{textAlignVertical:'center'}} name="arrow-right" color={'#A8AAC2'} size={25} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Contact')} style={[stylesMain.settingboxStyle,{width:windowWidth/1.14, marginBottom:20}]}>
                    <Text style={[stylesMain.subHeading3, {textAlignVertical:'center'}]}>Contact</Text>
                    <FontAwesome5 style={{textAlignVertical:'center'}} name="arrow-right" color={'#A8AAC2'} size={25} />
                </TouchableOpacity>
                <TouchableOpacity style={[stylesMain.settingboxStyle,{width:windowWidth/1.14, marginBottom:20}]}>
                    <Text style={[stylesMain.subHeading3, {textAlignVertical:'center'}]}>Notifications</Text>
                    <FontAwesome5 style={{textAlignVertical:'center'}} name="arrow-right" color={'#A8AAC2'} size={25} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('SettingSetting')} style={[stylesMain.settingboxStyle,{width:windowWidth/1.14, marginBottom:20}]}>
                    <Text style={[stylesMain.subHeading3, {textAlignVertical:'center'}]}>Setting</Text>
                    <FontAwesome5 style={{textAlignVertical:'center'}} name="arrow-right" color={'#A8AAC2'} size={25} />
                </TouchableOpacity>
                <TouchableOpacity style={[stylesMain.settingboxStyle,{width:windowWidth/1.14, marginBottom:20}]}>
                    <Text style={[stylesMain.subHeading3, {textAlignVertical:'center'}]}>Log out</Text>
                    <FontAwesome5 style={{textAlignVertical:'center'}} name="arrow-right" color={'#A8AAC2'} size={25} />
                </TouchableOpacity>
             </ScrollView>
          </SafeAreaView>
    )
}

export default Setting