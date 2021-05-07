import React, { useState } from 'react';
import { SafeAreaView, ImageBackground, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { stylesMain } from '../Styles/Style';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Input, Overlay } from 'react-native-elements';

AntDesign.loadFont();

const Profile = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    const [visible, setVisible] = useState(false)
    const [visibleCard, setVisibleCard] = useState(false)

    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#F6F6F6' }]} >
            <ScrollView style={[stylesMain.scrollView1, , { marginBottom: 20 }]}>
                <ImageBackground style={{
                    resizeMode: 'cover',
                    justifyContent: 'center',
                    backgroundColor: '#F6F6F6'
                }} source={require('../assets/profilebackImg.png')}>
                    <View style={{ paddingHorizontal: 18, }}>
                        <View style={{ justifyContent: 'flex-end', flexDirection: 'row' }}>
                            <TouchableOpacity><Text style={[stylesMain.creditValue, { paddingTop: 10 }]}>Edit</Text></TouchableOpacity>
                        </View>
                        <View style={{ justifyContent: 'center', flexDirection: 'row', marginTop: windowWidth / 8, marginBottom: windowWidth / 4 }}>
                            <View style={{ width: windowWidth / 4, height: windowWidth / 4, justifyContent: 'flex-end', borderRadius: windowWidth / 8, borderWidth: 2, borderColor: '#fff' }}>
                                <Image style={{ alignSelf: 'center', width: windowWidth / 4.5, height: windowWidth / 4.5, borderRadius: windowWidth / 9 }} source={require('../assets/imagetest.png')} />
                            </View>
                            <View style={{ justifyContent: 'center', flexDirection: 'column', paddingLeft: 10 }}>
                                <Text style={[stylesMain.accountTitle, { textAlignVertical: 'center' }]}>Branddon Foote</Text>
                                <Text style={[stylesMain.subHeading2, { color: '#94380B' }]}>Spokane, WA</Text>
                            </View>
                        </View>
                    </View>
                </ImageBackground>
                <View style={[{ marginTop: 20 }]}>
                    <View style={{ marginLeft: 30 }}>
                        <Text style={[stylesMain.profileHeading]}>Welcome, Brandon</Text>
                        <View style={[stylesMain.singlelineBorder, { marginLeft: 0 }]}></View>
                        <Text style={[stylesMain.subHeading2, { color: '#C5C5C5' }]}>Upcoming</Text>
                    </View>
                    <ScrollView horizontal={true} style={{ flex: 1, margin: 20, marginTop: 0 }}>
                        <TouchableOpacity onPress={() => { setVisible(true) }} style={[stylesMain.upcomingBox, { width: windowWidth / 1.5 }]}>
                            <Text style={[stylesMain.subHeading3]}>1 Hour Studio Time</Text>
                            <Text style={[stylesMain.upcomingText]}>April 15th, 2021</Text>
                            <Text style={[stylesMain.upcomingText]}>11:00 - 12:00 GMT-7</Text>
                            <View style={{ alignItems: 'flex-end' }} >
                                <AntDesign name="clockcircleo" color={'#464A85'} size={30} />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[stylesMain.upcomingBox, { width: windowWidth / 1.5 }]}>
                            <Text style={[stylesMain.subHeading3]}>2 Hour Studio Time</Text>
                            <Text style={[stylesMain.upcomingText]}>April 15th, 2021</Text>
                            <Text style={[stylesMain.upcomingText]}>11:00 - 12:00 GMT-7</Text>
                            <View style={{ alignItems: 'flex-end' }} >
                                <AntDesign name="clockcircleo" color={'#464A85'} size={30} />
                            </View>
                        </TouchableOpacity>
                    </ScrollView>
                    <View style={{ marginLeft: 30 }}>
                        <Text style={[stylesMain.subHeading2, { color: '#C5C5C5', marginBottom: 0, marginTop: 10 }]}>Creator Package</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('ProfileDetails')} style={[stylesMain.upcomingBox, { width: windowWidth / 1.4, backgroundColor: '#464A85', marginLeft: 0 }]}>
                            <View style={[stylesMain.creaeterPakage, { width: windowWidth / 4.4 }]}>
                                <Text style={{ fontSize: 11, fontFamily: 'Montserrat-Bold', color: '#464A85', padding: 5 }}>ACTIVE</Text>
                            </View>
                            <View style={{ justifyContent: "space-between", flexDirection: 'row' }}>
                                <Text style={[stylesMain.subHeading1, { marginTop: 15 }]}>Basic Membership</Text>
                                <AntDesign name="star" color={'#F66414'} size={25} />
                            </View>
                        </TouchableOpacity>

                        <View style={{ marginTop: 15 }}>
                            <Text style={[stylesMain.subHeading2, { color: '#C5C5C5', marginBottom: 0 }]}>Wallet</Text>
                            <TouchableOpacity onPress={() => { setVisibleCard(true) }} style={[stylesMain.upcomingBox, { width: windowWidth / 1.4, backgroundColor: '#191919', marginLeft: 0, paddingHorizontal: 25 }]}>
                                <View style={{ justifyContent: "space-between", flexDirection: 'row' }}>
                                    <Text style={[stylesMain.subHeading1, { marginTop: 15, color: "#979797" }]}>Credit Card</Text>
                                    <Image style={{ marginTop: 8 }} source={require('../assets/image2.png')} />
                                </View>
                                <Text style={[stylesMain.subHeading1, { paddingTop: 40, color: "#979797" }]}>0000 0000 0000 0000</Text>
                            </TouchableOpacity>
                        </View>
                    </View>


                    <Overlay overlayStyle={[stylesMain.overlayStyle, { backgroundColor: '#464A85'}]} isVisible={visible} onBackdropPress={() => setVisible({ visible: !visible })}>
                        <View style={{ paddingHorizontal: 15, }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={[stylesMain.subHeading3, { color: '#F6F6F6' }]}>1 Hour Studio Time</Text>
                                <AntDesign name="clockcircleo" color={'#F6F6F6'} size={30} />
                            </View>
                            <View style={[stylesMain.creditValue1Space]}>
                                <Text style={[stylesMain.creditValue1]}>Day</Text>
                                <Text style={[stylesMain.creditValue1, { fontFamily: 'Montserrat-Bold' }]}>April 15th, 2021</Text>
                            </View>
                            <View style={[stylesMain.creditValue1Space]}>
                                <Text style={[stylesMain.creditValue1]}>Hour</Text>
                                <Text style={[stylesMain.creditValue1, { fontFamily: 'Montserrat-Bold' }]}>11:00 - 12:00 GMT-7</Text>
                            </View>
                            <View style={[stylesMain.creditValue1Space]}>
                                <Text style={[stylesMain.creditValue1]}>Location</Text>
                                <Text style={[stylesMain.creditValue1, { fontFamily: 'Montserrat-Bold' }]}>Spokane Washington</Text>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                                <TouchableOpacity style={[stylesMain.popschedule]}>
                                    <Text style={[stylesMain.creditbtn1]}>Edit schedule</Text>
                                </TouchableOpacity >

                                <TouchableOpacity onPress={() => { setVisible(false) }} style={[stylesMain.popschedule, { borderColor: '#EB5555' }]}>
                                    <Text style={[stylesMain.creditbtn1, { color: '#EB5555' }]}>Cencel</Text>
                                </TouchableOpacity >
                            </View>
                        </View>
                    </Overlay>

                    <Overlay overlayStyle={[stylesMain.overlayStyle, { backgroundColor: '#1A1A1B', borderRadius: 10 }]} isVisible={visibleCard} onBackdropPress={() => setVisibleCard({ visibleCard: !visibleCard })}>
                        <View style={{ paddingHorizontal: 15, padding: 15 }}>
                            <Text style={[stylesMain.amuntText, { color: "#F6F6F6" }]}>Your Credit Card</Text>
                        </View>
                        <View style={stylesMain.overCard}>
                            <View style={{ justifyContent: "space-between", flexDirection: 'row' }}>
                                <Text style={[stylesMain.totalText, { color: "#979797", fontSize: 14 }]}>Credit Card</Text>
                                <Image source={require('../assets/image2.png')} />
                            </View>
                            <View style={{marginTop:40}}>
                                <Text style={stylesMain.cardBody}>0000 0000 0000 0000</Text>
                            </View>
                        </View>
                        <View style={{ paddingHorizontal: 15,}}>
                            <View style={{flexDirection:"row", justifyContent:"space-between"}}>
                                <Text style={[stylesMain.totalText, { color: "#979797", fontSize: 14 }]}>Name</Text>
                                <Text style={[stylesMain.cardBody, {fontSize:13}]}>LOREM IPSUM D S AMET</Text>
                            </View>
                            <View style={{flexDirection:"row", justifyContent:"space-between", paddingVertical:15}}>
                                <Text style={[stylesMain.totalText, { color: "#979797", fontSize: 14 }]}>Number</Text>
                                <Text style={[stylesMain.cardBody, {fontSize:13}]}>0000 0000 0000 0000</Text>
                            </View>
                            <View style={{flexDirection:"row", justifyContent:"space-between"}}>
                                <Text style={[stylesMain.totalText, { color: "#979797", fontSize: 14 }]}>Due Date</Text>
                                <Text style={[stylesMain.cardBody, {fontSize:13}]}>05/2025</Text>
                            </View>
                            <View style={{alignItems:"center", marginVertical:15}}>
                                <TouchableOpacity style={stylesMain.editButtton} onPress={()=>alert('Success')}>
                                    <Text style={[stylesMain.cardBody, {fontSize:14}]}>Edit info</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Overlay>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Profile