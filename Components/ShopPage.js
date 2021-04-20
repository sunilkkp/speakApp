import React, { useState } from 'react';
import { SafeAreaView, View, Text, Image, TouchableOpacity, TextInput, ScrollView, Dimensions } from 'react-native';
import { stylesMain } from '../Styles/Style';
import  TabNavigation  from '../Navigators/TabNavigation';
import { red100 } from 'react-native-paper/lib/typescript/styles/colors';

const ShopPage = ({navigation}) => {
    const goNextButton = () => {
        navigation.navigate('CreatorPackage')
    }
    const windowWidth = Dimensions.get('window').width;
    return(
        <SafeAreaView style={[stylesMain.mainContent]} >
            <View style={[stylesMain.mainContnet1]}>
                <View style={{flex:0.2}}>
                    <Text style={[stylesMain.heading1]}>Shop </Text>
                </View>

                <View style={{flex:0.37, flexDirection:'row',justifyContent:'space-between'}}>
                    <TouchableOpacity style={[stylesMain.touchCard1]}  onPress={goNextButton}>
                        <Text style={[stylesMain.subHeading1]}>Creator  Packages</Text>
                        <View style={{alignItems: "flex-end"}}>
                            <Image source={require('../assets/MaskGroup.png')} />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={[stylesMain.touchCard1, {backgroundColor:"#fff"} ]}>
                        <Text style={[stylesMain.subHeading1, {width:80,color:'#464A85'}]}>Studio Tour</Text>
                        <View style={{alignItems: "flex-end"}}>
                            <Image source={require('../assets/MaskMap.png')} />
                        </View>
                        <Image style={{position:"absolute" , top:1, right:0}} source={require('../assets/Group58.png')} />
                    </TouchableOpacity>
                </View>

                <View style={{flex:.15,paddingTop:25}}>
                    <Text style={[stylesMain.subHeading1,{color:"#464A85"}]}>Wallet</Text>
                    <Text style={[stylesMain.paragraph1, {borderBottomWidth:0.8, borderBottomColor:'#000000', paddingBottom:10}]}>Set a payment method for shopping on our app</Text>
                </View>

                <View style={{flex:.25}}>
                    <View style={[stylesMain.cardDemo,{flex:1, flexDirection:'column'}]}>
                        <View style={[stylesMain.cardDemopart1, {flex:0.6,}]}> 
                            <Text style={[stylesMain.creditValue]}>0000 0000 0000 0000</Text>
                            <View style={{paddingTop:35}}>
                                <Image  source={require('../assets/image2.png')} />
                            </View>
                        </View>
                        <View style={{flex:0.3, paddingLeft:20}}>
                            <Text style={{ fontFamily:'Montserrat-Bold', color:'#6D6D6D', fontSize:18}}> Credit Card</Text>
                        </View>
                    </View>
                </View>
              
            </View>
        </SafeAreaView>
        
    )
}

export default ShopPage