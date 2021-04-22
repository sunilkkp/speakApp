import React, { useState } from "react";
import { Dimensions } from 'react-native';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, Switch, Modal } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
const OPTIONS = ['English', 'US'];

const windowWidth = Dimensions.get('window').width;
const LangPicker = (props) => {
 
    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#F6F6F6' }]} >
          <ScrollView>
            <View style={[{backgroundColor: '#E2E2E2', }]}>
                <View >
                    <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => { setVisibleLang(false) }}  >
                        <Icon name="arrowleft" size={25} color="#464A85" />
                    </TouchableOpacity>
                </View>
            </View>
            <View>
                <TouchableOpacity onPress = {()=> props.changeModalVisibility(false)} ></TouchableOpacity>
            </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default LangPicker