import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';

const CreatorPackage = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#fff' }]} >
            <ScrollView style={[stylesMain.scrollView1]}>
                <View style={{ flex: 0.5, paddingHorizontal: 25, paddingBottom: 40, backgroundColor: '#464A85', }}>
                    <Text style={[stylesMain.heading1, { color: '#fff', paddingTop: 15 }]}>Creator</Text>
                    <Text style={[stylesMain.heading1, { color: '#fff', paddingTop: 0 }]}>Packages</Text>
                    <Text style={{ color: '#9C9EBB', paddingTop: 8, width: windowWidth / 1.5 }}>
                        Purchasing a Creator Package, you get access to book how many studio times you need to create your podcasts in our studio.
                    </Text>
                </View>
                <View style={{ backgroundColor: '#464A85' }}>
                    <View style={{ borderTopLeftRadius: 36, borderTopRightRadius: 36, backgroundColor: '#fff' }}>

                        <View style={{ marginHorizontal: 20, paddingTop: 20, }}>
                            <Text style={[stylesMain.subHeading2]}>Get a Creator Package</Text>
                            <View style={[stylesMain.singlelineBorder]}></View>
                            {/*  */}
                            <View style={{ paddingBottom: 20 }}>
                                <TouchableOpacity onPress={() => navigation.navigate('Details')}>
                                    <View style={[stylesMain.imgBoxStyle]}>
                                        <View style={{ padding: 30, alignItems: 'center' }}>
                                            <Image source={require('../assets/MaskGroup.png')} />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                                <View style={{ marginTop: 10 }}>
                                    <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                                        <Text style={[stylesMain.subHeading3]}>Basic Membership</Text>
                                        <Text style={[stylesMain.subHeading3]}>$100</Text>
                                    </View>
                                    <Text style={[stylesMain.paragraph1, { paddingTop: 5 }]}>See the benefits of a Basic Membership</Text>
                                </View>
                            </View>

                            <View style={{ paddingBottom: 20 }}>
                                <View style={[stylesMain.imgBoxStyle, { backgroundColor: '#DBEF1C' }]}>
                                    <View style={{ padding: 30, alignItems: 'center' }}>
                                        <Image source={require('../assets/MaskGroup.png')} />
                                    </View>
                                </View>
                                <View style={{ marginTop: 10 }}>
                                    <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                                        <Text style={[stylesMain.subHeading3]}>Premium Membership</Text>
                                        <Text style={[stylesMain.subHeading3]}>$500</Text>
                                    </View>
                                    <Text style={[stylesMain.paragraph1, { paddingTop: 5 }]}>See the benefits of a Premium Membership</Text>
                                </View>
                            </View>

                            <View style={{ paddingBottom: 20 }}>
                                <View style={[stylesMain.imgBoxStyle, { backgroundColor: '#EE551A' }]}>
                                    <View style={{ padding: 30, alignItems: 'center' }}>
                                        <Image source={require('../assets/MaskGroup.png')} />
                                    </View>
                                </View>
                                <View style={{ marginTop: 10 }}>
                                    <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                                        <Text style={[stylesMain.subHeading3]}>Executive Membership</Text>
                                        <Text style={[stylesMain.subHeading3]}>$1000</Text>
                                    </View>
                                    <Text style={[stylesMain.paragraph1, { paddingTop: 5 }]}>See the benefits of a Executive Membership</Text>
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

export default CreatorPackage