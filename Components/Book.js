import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';

const Book = ({ navigation }) => {
       const windowWidth = Dimensions.get('window').width;
    return(
        <SafeAreaView style={[stylesMain.mainContent,{ backgroundColor:'#fff'}]} >
             <ScrollView style={[stylesMain.scrollView1]}>
                <View style={{flex:0.5,paddingHorizontal: 25,paddingBottom:40, backgroundColor:'#464A85', }}>
                    <Text style={[stylesMain.heading1, {color:'#fff', paddingTop:15}]}>Book</Text>
                    <Text style={{color:'#9C9EBB',paddingTop:8, width:windowWidth/1.5}}>
                    Book a studio time on our studio with your creator package!
                    </Text>
                </View>
                <View style={{backgroundColor:'#464A85'}}>
                    <View style={{borderTopLeftRadius:36 , borderTopRightRadius:36, backgroundColor:'#F6F6F6'}}>

                        <View style={{marginHorizontal: 20, paddingTop:20, }}>
                            <Text style={[stylesMain.paragraph1,{fontSize:14}]}>Creator Package</Text>
                            <View style={{ marginTop:4}}>
                                    <View style={{flexDirection:'row'}}>
                                        <Text style={[stylesMain.subHeading3]}>Basic Membership</Text>
                                        <Text style={[{ fontFamily:"Montserrat-Bold", color:'#464A85',textAlignVertical:'center',fontSize:11,marginLeft:5,backgroundColor:"#DBEF1C", borderRadius:12, paddingLeft:12, paddingRight:12}]}>Active</Text>
                                    </View>
                                </View>
                           {/*  */}
                            <View style={{paddingTop:50,marginHorizontal: 30 ,justifyContent:'space-between', flexDirection:'row'}}>
                                <TouchableOpacity onPress={() => navigation.navigate('DetailsBooking')} style={[stylesMain.imgBoxStyle,{width:windowWidth/2.8, backgroundColor:'#DBEF1C' }]}>
                                    <View style={{padding:25,alignItems:'center'}}>
                                    <Image source={require('../assets/bookmike.png')} />
                                    <Text style={[stylesMain.buttonText,{marginTop:20}]}>2 Hour</Text>
                                    <Text style={[stylesMain.buttonText]}>Studio Time</Text>
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity style={[stylesMain.imgBoxStyle,{width:windowWidth/2.9, backgroundColor:'#DBEF1C' }]}>
                                    <View style={{padding:25,alignItems:'center'}}>
                                    <Image source={require('../assets/bookmike.png')} />
                                    <Text style={[stylesMain.buttonText,{marginTop:20}]}>2 Hour</Text>
                                    <Text style={[stylesMain.buttonText]}>Studio Time</Text>
                                    </View>
                                </TouchableOpacity>
                            
                            </View>
                            <View>
                            <View style={[stylesMain.arrowBtn]} >
                                <View style={[stylesMain.container__arrow, stylesMain.container__arrow_tr,{right:windowWidth/3.5,}]}></View>
                                <View style={{flexDirection:'row'}}>
                                <Text style={[stylesMain.arrowBtnTxt, {fontFamily: 'Montserrat-Regular',}]}>Left to book:</Text><Text style={[stylesMain.arrowBtnTxt]}> 4 hours</Text>
                                </View>
                              
                            </View>
                            </View>

                            {/*  */}
                        </View>
                    </View>
                </View>
             </ScrollView>
          </SafeAreaView>
    )
}

export default Book