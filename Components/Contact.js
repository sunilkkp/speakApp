import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions,ImageBackground } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Foundation from 'react-native-vector-icons/Foundation';
import Icon from 'react-native-vector-icons/AntDesign';
import AntDesign from 'react-native-vector-icons/AntDesign';

Icon.loadFont();
AntDesign.loadFont();
Foundation.loadFont();
Fontisto.loadFont();


const Contact = ({navigation}) => {
       const windowWidth = Dimensions.get('window').width;
       const windowHeight = Dimensions.get('window').height;
    return(
        <SafeAreaView style={[{ backgroundColor:'#fff',flex:1}]} >
             {/* <ScrollView style={[stylesMain.scrollView1]}> */}
             <ImageBackground style={{
                    resizeMode: 'cover',
                    backgroundColor: '#F6F6F6',
                    height:windowHeight/2.8,
                    width:windowWidth,

                }} source={require('../assets/contact.png')}>
                       <View style={[{ width: windowWidth, flexDirection: 'column', justifyContent: 'center', }]}>
                          <View style={[{ flexDirection: 'row', padding: 25 }]}>
                        <View style={{ flex: 0.4 }}>
                            <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                <Icon name="arrowleft" size={25} color="#fff" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ flex: 0.6 }}>
                            <Text style={[stylesMain.headerText, { color:'#fff',alignItems: 'center' }]}>Contact</Text>
                        </View>
                    </View>
                </View>
                </ImageBackground>
           
                <ImageBackground style={{
                    resizeMode: 'cover',
                    // flex:0.6,
                    // justifyContent: 'center',
                    backgroundColor: '#F6F6F6',
                    height:windowHeight/1.3,
                    width:windowWidth,

                }} source={require('../assets/map.png')}>
                </ImageBackground>
             {/* </ScrollView> */}
                  {/*  */}
                  <View style={{ position:'absolute', top:windowHeight/3.1, width:windowWidth, paddingHorizontal:20}}>

                       <View style={[stylesMain.arrowBtn1,{marginTop:0,borderRadius:20,borderColor:'transparent'}]} >
                                <View style={[stylesMain.contacthalfcircle,{ width : windowWidth/3, height:windowWidth/5,right:windowWidth/3.9, top:-windowWidth/5.2 }]}>
                                <View style={{alignItems:'center', flexDirection:'column', flex:1,justifyContent:'flex-end'}}>
                                <Image source={require('../assets/bluelogo.png')} />
                                </View>
                               
                                </View>
                                <View style={[stylesMain.contactBox]}>
                                <View style={{flexDirection:'row'}}>
                                    <Foundation style={[stylesMain.contactIcon]} name="telephone" size={30} color="#474B85"/>
                                    <View>
                                        <Text style={[stylesMain.contactsubheading]}>Phone</Text>
                                        <Text style={[stylesMain.contactheading]}>509-219-0366</Text>
                                    </View>
                                    </View>
                                </View>
                                <View style={[stylesMain.contactBox]}>
                                <View style={{flexDirection:'row'}}>
                                    <Fontisto style={[stylesMain.contactIcon]}  name="email" size={30} color="#474B85"/>
                                    <View>
                                        <Text style={[stylesMain.contactsubheading]}>Email</Text>
                                        <View style={{flexDirection:'row'}}>
                                        <Text style={[stylesMain.contactheading,{flexShrink:1, width:windowWidth/1.6}]}>hello@speakpodcasting.com</Text>
                                        </View>
                                    </View>
                                    </View>
                                </View>

                                <View style={[stylesMain.contactBox,]}>
                                    <View style={{flexDirection:'row'}}>
                                    <AntDesign style={[stylesMain.contactIcon]} name="earth" size={30} color="#474B85"/>
                                    <View>
                                        <Text style={[stylesMain.contactsubheading]}>Website</Text>
                                        <Text style={[stylesMain.contactheading]}>speakstudios.com</Text>
                                    </View>
                                    </View>
                                </View>

                                <View style={[stylesMain.contactBox,]}>
                                    <View style={{flexDirection:'row'}}>
                                    <Image style={[{marginRight:15}]} source={require('../assets/location1.png')} />
                                    <View>
                                        <Text style={[stylesMain.contactsubheading]}>Location</Text>
                                        <Text style={[stylesMain.contactheading]}>Spokane Washington</Text>
                                    </View>
                                    </View>
                                </View>
                            </View>
                </View>
                {/*  */}
          </SafeAreaView>
    )
}

export default Contact