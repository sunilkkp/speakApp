import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';

const CreatorPackage = () => {
       const windowWidth = Dimensions.get('window').width;
    return(
        <SafeAreaView style={[stylesMain.mainContent,{ backgroundColor:'#fff'}]} >
             <ScrollView style={[stylesMain.scrollView1]}>
                <View style={{paddingHorizontal: 20,paddingBottom:20, backgroundColor:'#464A85', }}>
                    <Text style={[stylesMain.heading1, {color:'#fff', paddingTop:10}]}>Creator</Text>
                    <Text style={[stylesMain.heading1, {color:'#fff', paddingTop:0}]}>Packages</Text>
                    <Text style={{color:'#F6F6F6', width:windowWidth/1.5}}>
                    Purchasing a Creator Package, you get access to book how many studio times you need to create your podcasts in our studio.
                    </Text>
                </View>
                <View style={{borderTopLeftRadius:36 , borderTopRightRadius:36, backgroundColor:'#fff'}}>
                    <View style={{marginHorizontal: 20, paddingTop:20, }}>
                        <Text style={{color:'#464A85', fontSize:18, fontFamily:"Montserrat-Medium" }}>Get a Creator Package</Text>
                        <View style={{borderBottomColor:'#000000', borderBottomWidth:1, marginTop:5, marginBottom:5}}></View>
                        <View style={{ borderWidth:1, backgroundColor:'#464A85', borderRadius:12}}>
                        <View style={{padding:20, alignItems:'center'}}>
                         <Image source={require('../assets/MaskGroup.png')} />
                        </View>
                           
                        </View>
                    </View>
                  
                </View>
             </ScrollView>
          </SafeAreaView>
    )
}

export default CreatorPackage