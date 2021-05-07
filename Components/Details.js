import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import Animated from 'react-native-reanimated';
import { Picker } from '@react-native-picker/picker';
import BottomSheet from 'reanimated-bottom-sheet';


Icon.loadFont();

const renderHeader = () => (
    <View style={{ backgroundColor: "#DBEF1C", borderTopLeftRadius: 40, borderTopRightRadius: 40 }}>
        <View style={{ padding: 20, paddingBottom: 10 }}>
            <Text style={stylesMain.actionStyle}>Checkout</Text>
        </View>
    </View>
);


const Details = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    const sheetRef = React.createRef();
    const [selectedValue, setSelectedValue] = useState('')
    const fall = new Animated.Value(1)
    const windowHeight = Dimensions.get('window').height;

    const renderInner = () => (
        <View style={{ backgroundColor: "#F6F6F6"}}>
            <View style={{ padding: 20, marginTop: 15 }}>
                <Text style={stylesMain.actionTitle}>Category</Text>
                <Text style={stylesMain.actionTextMain}>Basic Membership</Text>
            </View>
            <View style={{ padding: 20, marginTop: 10, paddingTop: 0 }}>
                <Text style={stylesMain.actionTitle}>Features</Text>
                <Text style={stylesMain.actionTextMain}>4 Hours Studio Time</Text>
            </View>
            <View style={stylesMain.dropPiker}>
                <Text style={[stylesMain.actionTitle, { fontSize: 14, marginLeft: 15, marginTop: 10 }]}>Payment method</Text>
                <Picker selectedValue={selectedValue} style={{ height: 40, width: "100%", justifyContent: "center" }} onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
                    <Picker.Item label="Credit Card" value="Credit Card" />
                    <Picker.Item label="Master Card" value="Master Card" />
                </Picker>
            </View>
            <View style={{ alignItems: "flex-end", padding: 15, paddingRight: 30 }}>
                <Text style={stylesMain.totalText}>Total</Text>
                <Text style={stylesMain.amuntText}>$100</Text>
            </View>
            <View style={{ marginBottom: 20 }}>
                <View style={stylesMain.checkButton}>
                    <TouchableOpacity onPress={() => navigation.navigate('Finised')}>
                        <Text style={stylesMain.bottmButn}> Purchase</Text>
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
                    snapPoints={[500, 0]}
                    borderRadius={10}
                    initialSnap={1}
                    callbackNode={fall}
                    renderContent={renderInner}
                    renderHeader={renderHeader}
                    enabledGestureInteraction={true}
                    enabledInnerScrolling={true}
                />
            <View style={{flexDirection:'column',justifyContent:'flex-start',flex:1}}>
                <View style={[stylesMain.container,{flex:0.8}]}>
                    
                    <ImageBackground style={[stylesMain.backImage, { width: windowWidth, flexDirection:'column', justifyContent:'flex-start'}]} 
                    source={require('../assets/Rectan19.png')}
                    >
                        <View style={[stylesMain.detailsMain,{paddingTop:20}]}>
                            <View style={{ flex: 0.4 }}>
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                            <View style={{ flex: 0.6 }}>
                                <Text style={[stylesMain.headerText, { alignItems: 'center' }]}>Details</Text>
                            </View>
                        </View>
                        <View style={[stylesMain.detailCard,{position:'relative'}]}>
                            <Image source={require('../assets/MaskGroup.png')} />
                      
                        </View>
                        <View style={[stylesMain.cardBorder, { top:240,borderBottomWidth:0,borderTopWidth:1, borderColor:'#DDDDDD'}]}>
                            <Text></Text>
                        </View>
                      
                        <View style={{ marginTop: 30 }}>
                            <Text style={stylesMain.cardTextBottom}>Creator Package</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBaisic}>Basic Membership</Text>
                        </View>
                        <View>
                            <Text style={stylesMain.cardTextBottom}>4 Hours Studio Time</Text>
                        </View>
                        <View style={{ marginTop: 5 }}>
                            <Text style={stylesMain.cardTextBaisic}> $100</Text>
                        </View>
                        <View style={{ width: 210, marginLeft: 10,marginTop: 60  }}>
                    <View>
                        <Text style={stylesMain.featureBoxStyle}>Features</Text>
                    </View>
                    <View style={{ marginTop: 10 }}>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Branding of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Production of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Distribution of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Music for intro of your podcast</Text>
                        <Text style={[stylesMain.featureBoxStyle, { fontSize: 13 }]}>• Monetization opportunities</Text>
                    </View>
                </View>
                    </ImageBackground>
                </View>
  
                <View style={{flexDirection:'row', justifyContent:'center', marginTop:80}}>
                <View style={{ width: "75%", marginBottom: windowHeight/15 }}>
                    <View style={stylesMain.bottonLogin}>
                        <TouchableOpacity onPress={() => sheetRef.current.snapTo(0)}>
                            <Text style={stylesMain.bottmButn}> Purchase</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                </View>
             
                </View>
                
        </ScrollView>
            </SafeAreaView>

    )
}

export default Details