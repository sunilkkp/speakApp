import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';
import { Calendar } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/AntDesign';
import MatIcon from 'react-native-vector-icons/MaterialIcons';
import useDate from '../hooks/useDate';
import Animated from 'react-native-reanimated';
import BottomSheet from 'reanimated-bottom-sheet';
import AppIntroSlider from 'react-native-app-intro-slider';
const testIDs = require('../testIDs');
// 

MatIcon.loadFont();
Icon.loadFont();

const slides = [
    {
      key: 1,
      title: '11:00am - 12:00pm',
    },
    {
      key: 2,
      title: '12:00am - 01:00pm',
    },
    {
      key: 3,
      title: '01:00pm - 02:00pm',
    }
  ];
     // 
     const RenderItem = ({ item }) => {
        // let ScreenHeight = Dimensions.get("window").height;
        return (
         <View >
        <Text style={{alignSelf:'center',color: "#444780", fontSize: 14}}>{item.title}</Text>
      </View>
        );
      };
    // 
    const _renderSkipButton = () => {
        return (
          <TouchableOpacity onPress={onSkip}>
            <View style={[stylesMain.buttonCircle, {backgroundColor:"red"}]}>
              <Text style={{ color: "#fff"}}>Skip</Text>
              <Icon style={{ marginTop: 2 }} name="right" color="rgba(255, 255, 255, .9)" size={18} />
            </View>
          </TouchableOpacity>
    
        );
      };
// 
const renderHeader = () => (
    <View style={{ backgroundColor: "#DBEF1C", borderTopLeftRadius: 40, borderTopRightRadius: 40 }}>
        <View style={{ padding: 20, paddingBottom: 10 }}>
            <Text style={stylesMain.actionStyle}>Checkout</Text>
        </View>
    </View>
);

const theme = {
    'stylesheet.calendar.header': {
        week: {
            marginTop: 7,
            flexDirection: 'row',
            justifyContent: 'space-between',
            backgroundColor: "#E9E9F0",
            padding: 10,
            paddingBottom: 10,
            marginLeft: 2,
            marginRight: 2

        },
        monthText: {
            fontSize: 14,
            fontFamily: 'Montserrat-Bold',
            color: '#464A85',
        },
        dayHeader: {
            textAlign: 'center',
            color: "#A3A6B4",
            backgroundColor: "#E9E9F0",
            textTransform: 'uppercase',
            fontSize: 11,
        },
    },
    dayTextColor: '#464A85',
    arrowColor: '#464A85',
    textDayFontFamily: 'Montserrat-Medium',
    textDayFontSize: 14
}

const DetailsBooking = ({ navigation }) => {
 
    const windowWidth = Dimensions.get('window').width;
    const { currentdate } = useDate();
    const sheetRef = React.createRef();
    const fall = new Animated.Value(1)
    const windowHeight = Dimensions.get('window').height;


    const renderInner = () => (
        <View style={{ backgroundColor: "#F6F6F6", height: 600 }}>
            <View style={{ padding: 20, marginTop: 15 }}>
                <Text style={stylesMain.actionTitle}>Category</Text>
                <Text style={stylesMain.actionTextMain}>Basic Membership</Text>
            </View>
            <View style={{ padding: 20, marginTop: 10, paddingTop: 0 }}>
                <Text style={stylesMain.actionTitle}>Duration</Text>
                <Text style={stylesMain.actionTextMain}>1 Hours Studio Time</Text>
            </View>
            <View style={stylesMain.overlayStyle1}>
                <View>
                    <Text style={stylesMain.actionTitle}>Day</Text>
                    <Text style={stylesMain.actionTextMain}>April 15th, 2021</Text>
                </View>
                <View>
                    <Text style={[stylesMain.actionTitle, {textAlign:"right"}]}>Hour</Text>
                    <Text style={stylesMain.actionTextMain}>11:00 - 12:00 GMT-7</Text>
                </View>
            </View>
            <View style={{ padding: 20, marginTop: 10, paddingTop: 0 }}>
                <Text style={stylesMain.actionTitle}>Location</Text>
                <Text style={stylesMain.actionTextMain}>Spokane Washington</Text>
            </View>
            <View style={{ marginBottom: 20 }}>
                <View style={stylesMain.checkButton}>
                    <TouchableOpacity onPress={() => alert('Added Done')}>
                        <Text style={stylesMain.bottmButn}> Book</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
    return (
       
            <SafeAreaView style={[stylesMain.container, {height: windowHeight}]} >
                 <ScrollView style={{ backgroundColor: "#fff" }}>
                <BottomSheet
                    ref={sheetRef}
                    snapPoints={[600, 0]}
                    borderRadius={10}
                    initialSnap={1}
                    callbackNode={fall}
                    renderContent={renderInner}
                    renderHeader={renderHeader}
                    enabledGestureInteraction={true}
                    enabledInnerScrolling={true}
                />
                <View style={[stylesMain.container,{flexDirection:'column', justifyContent:'flex-start'}]}>
                    <ImageBackground style={{ width: windowWidth }} source={require('../assets/Rectan19.png')}>
                        <View style={{ justifyContent: "flex-start", padding: 20}}>
                            <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                <Icon name="arrowleft" style={{ fontFamily: "Montserrat-Bold", fontWeight: "bold" }} size={25} color="#464A85" />
                            </TouchableOpacity>
                        </View>
                    </ImageBackground>
                    <View style={{ justifyContent: "space-between", width: windowWidth }}>
                        <View style={{ padding: 30, paddingBottom: 10, paddingTop: 10, flexDirection: "row", justifyContent: "space-between" }}>
                            <View style={{ justifyContent: "center" }}>
                                <Text style={stylesMain.cardTextBottom}>Booking</Text>
                                <Text style={[stylesMain.cardTextBaisic]}>1 Hour</Text>
                                <Text style={stylesMain.cardTextBaisic}>Studio Time</Text>
                            </View>
                            <View>
                                <Image source={require('../assets/adioGroup.png')} />
                            </View>
                        </View>
                        <View>
                            <Calendar
                                testID={testIDs.calendars.FIRST}
                                current={currentdate}
                                calendarWidth={320}
                                hideDayNames={true}
                                showWeekNumbers={true}
                                theme={theme}
                                style={{ paddingLeft: 20, paddingRight: 10 }}
                                markingType={'custom'}
                                markedDates={{
                                    [currentdate]: {
                                        selected: true,
                                        customStyles: {
                                            container: {
                                                backgroundColor: '#464A85',
                                                borderRadius: 12,
                                                width: 40,
                                                height: 30
                                            },
                                            text: {
                                                color: '#fff'
                                            }
                                        }
                                    },
                                }}
                            />
                        </View>
                        <View style={{ paddingHorizontal: 25 }}>
                            <Text style={[stylesMain.featureBoxStyle, { fontSize: 12 }]}>Choose the time</Text>
                        </View>
                        <View style={{ flexDirection: "row",justifyContent: "space-between", paddingHorizontal: 20, marginTop: 20 }}>
                            <TouchableOpacity>
                                <MatIcon name="keyboard-arrow-left" size={25} color="#444780" />
                            </TouchableOpacity>
                            <AppIntroSlider
                            data={slides}
                            renderItem={RenderItem}
                            // onDone={onDone}
                            dotStyle={{ backgroundColor: "#fff" ,display:'none'}}
                            showSkipButton={false}
                            showNextButton={false}
                            // renderSkipButton={_renderSkipButton}
                            />
                            {/* <View>
                                <Text style={[stylesMain.actionTextMain, { color: "#444780", fontSize: 14 }]}>11:00am - 12:00pm</Text>
                            </View> */}
                            <TouchableOpacity>
                                <MatIcon name="keyboard-arrow-right" size={25} color="#444780" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ paddingHorizontal: 25, marginTop: 20 }}>
                            <Text style={[stylesMain.featureBoxStyle, { fontSize: 12 }]}>Choose your location</Text>
                            <View style={{ marginTop: 10, flexDirection: "row",flexWrap:'wrap', justifyContent:'space-between' }}>
                                <TouchableOpacity style={[stylesMain.calendarButton,{marginTop:4}]}>
                                    <Text style={[stylesMain.accountTitle, { fontSize: 11 }]}>Spokane Washington</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[stylesMain.calendarButton1,{marginLeft:4,marginRight:4,marginTop:4}]}>
                                    <Text style={[stylesMain.accountTitle, { fontSize: 11, color: "#464A85" }]}>Boise</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[stylesMain.calendarButton1,{marginTop:4}]}>
                                    <Text style={[stylesMain.accountTitle, { fontSize: 11, color: "#464A85" }]}>Coeur d’Alene</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={{ marginBottom: 40, margin: 30, marginTop: 0 }}>
                            <View style={stylesMain.bottonLogin}>
                                <TouchableOpacity onPress={() => sheetRef.current.snapTo(0)}>
                                    <Text style={stylesMain.bottmButn}> Book</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
                </ScrollView>
            </SafeAreaView>
        
    )
}

export default DetailsBooking