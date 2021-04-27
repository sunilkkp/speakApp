import React from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { stylesMain } from '../Styles/Style';

const ShopPage = ({ navigation }) => {
    const goNextButton = () => {
        navigation.navigate('CreatorPackage')
    }
    const windowWidth = Dimensions.get('window').width;
    return (
        <ScrollView>
            <SafeAreaView style={[stylesMain.mainContent]} >
                <View style={[{paddingHorizontal: 20}]}>
                    <View style={{ flex: 0.2 }}>
                        <Text style={[stylesMain.heading1]}>Shop </Text>
                    </View>

                    <View style={{ flex: 0.55, flexDirection: 'row', justifyContent: 'space-between', marginTop: 50 }}>
                        <TouchableOpacity style={[stylesMain.touchCard1,{width:windowWidth/2.5, paddingTop:25}]} onPress={goNextButton}>
                            <Text style={[stylesMain.subHeading1]}>Creator  Packages</Text>
                            <View style={{ alignItems: "flex-end", paddingTop:30 }}>
                                <Image source={require('../assets/MaskGroup.png')} />
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={[stylesMain.touchCard1, { width:windowWidth/2.5,backgroundColor: "#fff",paddingTop:25 }]} onPress={()=>{navigation.navigate('StudioTour')}}>
                            <Text style={[stylesMain.subHeading1, { width: 60, color: '#464A85' }]}>Studio Tour</Text>
                            <View style={{ alignItems: "flex-end" }}>
                                <Image source={require('../assets/MaskMap.png')} />
                            </View>
                            <Image style={{ position: "absolute", top: 0, right: 0 }} source={require('../assets/Group58.png')} />
                        </TouchableOpacity>
                    </View>

                    <View style={{ flex: .15, paddingTop: 25 }}>
                        <Text style={[stylesMain.subHeading1, { color: "#464A85" }]}>Wallet</Text>
                        <Text style={[stylesMain.paragraph1, { borderBottomWidth: 0.8, borderBottomColor: '#000000', paddingBottom: 10 }]}>Set a payment method for shopping on our app</Text>
                    </View>

                    <View style={stylesMain.crdNo}>
                        <View style={{ backgroundColor: "#252525", padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, flexDirection: "row", justifyContent: "space-between" }}>
                            <Text style={[stylesMain.cardBody, { color: "#B8B8B8", paddingTop: 35 }]}>0000 0000 0000 0000</Text>
                            <View style={{ paddingTop: 20 }}>
                                <Image source={require('../assets/image2.png')} />
                            </View>
                        </View>
                        <View style={{ padding: 15 }}>
                            <Text style={[stylesMain.cardBody, { color: "#6D6D6D" }]}> Credit Card</Text>
                        </View>
                    </View>

                </View>
            </SafeAreaView>
        </ScrollView>

    )
}

export default ShopPage