import React from "react";
import { Dimensions } from 'react-native';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, Switch, Modal } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
const OPTIONS = ['English', 'US'];

Icon.loadFont();

const windowWidth = Dimensions.get('window').width;
const onPressItem = (option)=>{

}
const option = OPTIONS.map((item, index)=>{
    return(
        <TouchableOpacity key ={index} onPress={()=>onPressItem(option)}>
            <Text>{item}</Text>
        </TouchableOpacity>
    )
})
const LangPicker = () => {
 
    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#F6F6F6' }]} >
          {/* <ScrollView>
            <View style={[{backgroundColor: '#E2E2E2', }]}>
                <View >
                    <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress = {()=> props.changeModalVisibility(false)} >
                        <Icon name="arrowleft" size={25} color="#464A85" />
                    </TouchableOpacity>
                </View>
            </View>
            </ScrollView> */}
            <TouchableOpacity><Text>{option}</Text></TouchableOpacity>
        </SafeAreaView>
    )
}

export default LangPicker