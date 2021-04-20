import React, { useState } from 'react';
import { SafeAreaView, ImageBackground, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Input, Overlay } from 'react-native-elements';


const Profile = () => {
    const windowWidth = Dimensions.get('window').width;
    const [visible, setVisible] = useState(false)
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
                <View style={[{ paddingHorizontal: 25, marginTop: 20 }]}>
                    <Text style={[stylesMain.profileHeading]}>Welcome, Brandon</Text>
                    <View style={[stylesMain.singlelineBorder]}></View>
                    <Text style={[stylesMain.subHeading2, { color: '#C5C5C5' }]}>Upcoming</Text>
                    <ScrollView horizontal={true} style={{ flex: 1, paddingTop: 20, paddingBottom: 20 }}>
                        <TouchableOpacity onPress={() => { setVisible(true) }} style={[stylesMain.upcomingBox, { width: windowWidth / 1.5 }]}>
                            <Text style={[stylesMain.subHeading3]}>1 Hour Studio Time</Text>
                            <Text style={[stylesMain.upcomingText]}>April 15th, 2021</Text>
                            <Text style={[stylesMain.upcomingText]}>11:00 - 12:00 GMT-Z</Text>
                            <View style={{ alignItems: 'flex-end' }} >
                                <AntDesign name="clockcircleo" color={'#464A85'} size={40} />
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[stylesMain.upcomingBox, { width: windowWidth / 1.5 }]}>
                            <Text style={[stylesMain.subHeading3]}>1 Hour Studio Time</Text>
                            <Text style={[stylesMain.upcomingText]}>April 15th, 2021</Text>
                            <Text style={[stylesMain.upcomingText]}>11:00 - 12:00 GMT-Z</Text>
                            <View style={{ alignItems: 'flex-end' }} >
                                <AntDesign name="clockcircleo" color={'#464A85'} size={40} />
                            </View>
                        </TouchableOpacity>
                    </ScrollView>
                    <Text style={[stylesMain.subHeading2, { color: '#C5C5C5', marginBottom: 15 }]}>Creator Package</Text>
                    <TouchableOpacity style={[stylesMain.upcomingBox, { width: windowWidth / 1.5, backgroundColor: '#464A85' }]}>
                        <View style={{ borderRadius: 36, backgroundColor: '#C4C4C4', width: windowWidth / 5, flexDirection: 'row', justifyContent: 'center', textAlignVertical: 'center' }}>
                            <Text style={{ fontSize: 11, fontFamily: 'Montserrat-Bold', color: '#464A85' }}>ACTIVE</Text>
                        </View>
                        <View style={{ justifyContent: 'space-around', flexDirection: 'row' }}>
                            <Text style={[stylesMain.subHeading1, { marginTop: 15 }]}>Basic Membership</Text>
                            <AntDesign name="star" color={'#F66414'} size={35} />
                        </View>
                    </TouchableOpacity>

                    <Text style={[stylesMain.subHeading2, { color: '#C5C5C5', marginBottom: 15 }]}>Wallet</Text>
                    <TouchableOpacity style={[stylesMain.upcomingBox, { width: windowWidth / 1.5, backgroundColor: '#191919' }]}>

                        <View style={{ justifyContent: 'space-around', flexDirection: 'row' }}>
                            <Text style={[stylesMain.subHeading1, { marginTop: 15 }]}>Credit Card</Text>
                            <Image style={{ marginTop: 8 }} source={require('../assets/image2.png')} />
                        </View>
                        <Text style={[stylesMain.subHeading1, { paddingTop: 20 }]}>0000 0000 0000 0000</Text>
                    </TouchableOpacity>


                    <Overlay overlayStyle={[stylesMain.overlayStyle,{backgroundColor:'#464A85'}]} isVisible={visible} onBackdropPress={() => setVisible({ visible: !visible })}>
                        <View style={{paddingHorizontal: 15,}}>
                        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
                            <Text style={[stylesMain.subHeading3,{color:'#F6F6F6'}]}>1 Hour Studio Time</Text>
                            <AntDesign name="clockcircleo" color={'#F6F6F6'} size={30} />
                        </View>
                        <View style={[stylesMain.creditValue1Space]}>
                            <Text style={[stylesMain.creditValue1]}>Day</Text>
                            <Text style={[stylesMain.creditValue1, {fontFamily:'Montserrat-Bold'}]}>April 15th, 2021</Text>
                        </View>
                        <View style={[stylesMain.creditValue1Space]}>
                            <Text style={[stylesMain.creditValue1]}>Hour</Text>
                            <Text style={[stylesMain.creditValue1, {fontFamily:'Montserrat-Bold'}]}>11:00 - 12:00 GMT-7</Text>
                        </View>
                        <View style={[stylesMain.creditValue1Space]}>
                            <Text style={[stylesMain.creditValue1]}>Location</Text>
                            <Text style={[stylesMain.creditValue1, {fontFamily:'Montserrat-Bold'}]}>Spokane Washington</Text>
                        </View>

                        <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:20}}>
                            <TouchableOpacity style={[stylesMain.popschedule]}>
                                <Text style={[stylesMain.creditbtn1]}>Edit schedule</Text>
                            </TouchableOpacity >

                            <TouchableOpacity onPress={() => {setVisible(false) }} style={[stylesMain.popschedule,{borderColor:'#EB5555', paddingHorizontal:35}]}>
                            <Text style={[stylesMain.creditbtn1,{ color:'#EB5555'}]}>Cencel</Text>
                            </TouchableOpacity >
                        </View>
                        </View>
                    </Overlay>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Profile