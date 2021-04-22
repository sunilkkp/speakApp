import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';

const MeetStudio = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    return (
        <SafeAreaView style={[stylesMain.container]} >
            <ImageBackground style={[stylesMain.backImage, { width: windowWidth }]} source={require('../assets/rectangle.png')}>
                <Text style={stylesMain.meetText}>Meet our studio</Text>
                <View style={{ marginTop: 20, width: "65%" }}>
                    <Text style={stylesMain.bookText}>
                        Book for FREE a 30min Studio Tour to meet our space and all
                        that we have to offer to you and your podcast!
                    </Text>
                </View>
                <View style={stylesMain.meetButton}>
                    <TouchableOpacity onPress={() => navigation.navigate('StudioTour')}>
                        <Text style={[stylesMain.bottmButn, { color: "#F6F6F6" }]}>Book 30min Studio Tour</Text>
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 15 }}>
                    <Text style={[stylesMain.bottmButn, { color: "#F6F6F6", fontSize: 14 }]}>Maybe later</Text>
                </View>
                {/* <View style={{marginTop:100}}>
                    <Image source={require('../assets/logo.png')} />
                </View> */}
            </ImageBackground>
        </SafeAreaView>
    )
}

export default MeetStudio