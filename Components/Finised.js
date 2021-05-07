import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';

Icon.loadFont();

const Finised = ({ navigation }) => {
    return (
        <SafeAreaView style={[stylesMain.container, { backgroundColor: "#464A85" }]} >
            <View>
                <Icon name="checkcircleo" color="#fff" size={60} />
            </View>
            <View style={{ marginTop: 20 }}>
                <Text style={[stylesMain.meetText, { fontSize: 36 }]}>Finished!</Text>
            </View>
            <View style={{ marginTop: 8, width: "65%" }}>
                <Text style={stylesMain.finisedText}>You purchased a Basic Membership and now can book 4 Studio Times.</Text>
            </View>
            <View style={{ marginBottom: 10, width:"100%" }}>
                <View style={[stylesMain.checkButton, {borderColor: "#b0b1c9", marginTop:40}]}>
                    <TouchableOpacity onPress={() => navigation.navigate('TabNavigation')}>
                        <Text style={[stylesMain.bottmButn, {color:"#b0b1c9"}]}> Book Studio Times</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default Finised