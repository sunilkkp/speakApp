import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';

Icon.loadFont();

const ProfileDetails = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    return (
        <ScrollView style={{ backgroundColor: "#fff" }}>
            <SafeAreaView style={[stylesMain.container]} >
                <View style={stylesMain.container}>
                    <ImageBackground style={[stylesMain.backImage, { width: windowWidth }]} source={require('../assets/Rectan19.png')}>
                        <View style={[stylesMain.detailsMain, { paddingTop: 20 }]}>
                            <View style={{ flex: 0.4 }}>
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                            <View style={{ flex: 0.6 }}>
                                <Text style={[stylesMain.headerText, { alignItems: 'center' }]}>Details</Text>
                            </View>
                        </View>
                        <View style={[stylesMain.detailCardActive]}>
                            <TouchableOpacity style={stylesMain.activeTex}>
                                <Text style={[stylesMain.finisedText, { color: "#464A85" }]}>ACTIVE</Text>
                            </TouchableOpacity>
                            <View style={{ alignItems: "center", marginTop: 30 }}>
                                <Image source={require('../assets/MaskGroup.png')} />
                            </View>
                        </View>
                        <View style={{ marginTop: 10 }}>
                            <Text style={stylesMain.cardTextBottom}>Creator Package</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBaisic}>Basic Membership</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBottom}>4 Hours Studio Time</Text>
                        </View>
                    </ImageBackground>
                </View>
                <View style={{ marginTop: 40, width: 210, marginLeft: 10, marginBottom:15}}>
                    <View>
                        <Text style={stylesMain.featureBoxStyle}>Features :</Text>
                    </View>
                    <View style={{ marginTop: 20 }}>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Branding of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Production of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Distribution of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Music for intro of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Monetization opportunities</Text>
                    </View>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}

export default ProfileDetails