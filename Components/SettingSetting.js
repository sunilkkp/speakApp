import React from 'react';
import { Dimensions } from 'react-native';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
const SettingSetting = () => {
    const windowWidth = Dimensions.get('window').width;
    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#F6F6F6' }]} >
            <ScrollView>
                <View style={[{ width: windowWidth, flexDirection: 'column', justifyContent: 'center', backgroundColor: '#D5D6DD', }]}>
                    <View style={[{ flexDirection: 'row', padding: 15 }]}>
                        <View style={{ flex: 0.4 }}>
                            <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                <Icon name="arrowleft" size={25} color="#464A85" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ flex: 0.6 }}>
                            <Text style={[stylesMain.headerText, { alignItems: 'center' }]}>Settings</Text>
                        </View>
                    </View>
                </View>

                <View style={{paddingHorizontal:20, padding:20}}> 
                    <View style={[stylesMain.subsettingbox]}>
                       <Text style={[stylesMain.creditValue1,{alignSelf:'center'}]}>Support</Text>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>FAQ</Text>
                            <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Mindbody Privacy Policy</Text>
                            <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Speak Privacy Policy</Text>
                            <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Version</Text>
                            <Text style={[stylesMain.subboxTxt]}>5.101.0 (v5.101.0)</Text>
                        </View>
                    </View>
                </View>

                <View style={{paddingHorizontal:20, padding:20}}> 
                    <View style={[stylesMain.subsettingbox]}>
                       <Text style={[stylesMain.creditValue1,{alignSelf:'center'}]}>Settings</Text>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Calendar Reminder</Text>
                            <View style={{flexDirection:'row'}}>
                                <Text style={[stylesMain.subboxTxt]}>60min</Text>
                                <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Language</Text>
                            <View style={{flexDirection:'row'}}>
                                <Text style={[stylesMain.subboxTxt]}>English</Text>
                                <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Send confirmation emails</Text>
                            <Icon style={{paddingTop:2}} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Version</Text>
                            <Text style={[stylesMain.subboxTxt]}>5.101.0 (v5.101.0)</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}

export default SettingSetting