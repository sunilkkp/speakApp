import React, { useState } from 'react';
import { SafeAreaView, View, Text, ScrollView, Dimensions, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import Animated from 'react-native-reanimated';
import { Picker } from '@react-native-picker/picker';
import BottomSheet from 'reanimated-bottom-sheet';

const renderHeader = () => (
    <View style={{ backgroundColor: "#DBEF1C", borderTopLeftRadius: 40, borderTopRightRadius: 40 }}>
        <View style={{ padding: 20, paddingBottom: 10 }}>
            <Text style={stylesMain.actionStyle}>Checkout</Text>
        </View>
    </View>
);

const StudioTour = ({ navigation }) => {
    const windowWidth = Dimensions.get('window').width;
    const sheetRef = React.createRef();
    const [selectedValue, setSelectedValue] = useState('')
    const fall = new Animated.Value(1)
    const windowHeight = Dimensions.get('window').height;

    const renderInner = () => (
        <View style={{ backgroundColor: "#F6F6F6", height: 570 }}>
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
        <ScrollView style={{ backgroundColor: "#fff" }}>
            <SafeAreaView style={[stylesMain.container, {height: windowHeight}]} >
                <BottomSheet
                    ref={sheetRef}
                    snapPoints={[570, 0]}
                    borderRadius={10}
                    initialSnap={1}
                    callbackNode={fall}
                    renderContent={renderInner}
                    renderHeader={renderHeader}
                    enabledGestureInteraction={true}
                    enabledInnerScrolling={true}
                />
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
                        <View style={[stylesMain.detailCard, { marginTop: 30 }]}>
                            <Image source={require('../assets/locationIcon.png')} />
                        </View>
                        <View style={[stylesMain.cardBorder, { bottom: 230 }]}>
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
                        <TouchableOpacity onPress={() => sheetRef.current.snapTo(0)}>
                            <Text style={stylesMain.bottmButn}> Purchase</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}
export default StudioTour