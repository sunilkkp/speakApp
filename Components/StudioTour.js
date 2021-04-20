import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';

const StudioTour = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    return (
        <ScrollView style={{ backgroundColor: "#fff" }}>
            <SafeAreaView style={[stylesMain.container]} >
                <View style={stylesMain.container}>
                    <ImageBackground style={[stylesMain.backImage, { width: windowWidth }]} source={require('../assets/Rectan19.png')}>
                        <View style={stylesMain.detailsMain}>
                            <View style={{ flex: 0.4 }}>
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                            <View style={{ flex: 0.6 }}>
                                <Text style={[stylesMain.headerText, { alignItems: 'center' }]}>Details</Text>
                            </View>
                        </View>
                        <View style={[stylesMain.detailCard, {marginTop:30}]}>
                            <Image source={require('../assets/locationIcon.png')} />
                        </View>
                        <View style={[stylesMain.cardBorder, {bottom:230}]}>
                            <Text></Text>
                        </View>
                        <View style={{ marginTop: 15 }}>
                            <Text style={stylesMain.cardTextBaisic}>Studio Tour</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBottom}>30min</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBaisic}>FREE</Text>
                        </View>
                        <View style={{ marginTop: 40 }}>
                            <Text style={stylesMain.TourText}> Book for FREE a 30min Studio Tour to meet our 
                                space and all that we have to 
                                offer to you and your podcast!
                            </Text>
                        </View>
                    </ImageBackground>
                </View>
                <View style={{ width: "75%", marginBottom: 20 }}>
                    <View style={stylesMain.bottonLogin}>
                        <TouchableOpacity onPress={() => alert('Purchsed is done')}>
                            <Text style={stylesMain.bottmButn}> Purchase</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}
export default StudioTour