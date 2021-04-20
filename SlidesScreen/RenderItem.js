import React, { useState } from 'react';
import { ImageBackground, Dimensions, Text,View, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import { stylesMain } from '../Styles/Style';

const RenderItem = ({ item }) => {
    let ScreenHeight = Dimensions.get("window").height;
    return (
      <ImageBackground style={[ stylesMain.mainContent,{ width: '100%', height: ScreenHeight }, ]} source={item.backgroundImage}>
        <View >
        <TouchableOpacity style={{flexDirection:'row', justifyContent: "flex-end", padding:15}} onPress={()=>alert('Working on!')}>
          <Text style={stylesMain.title}>{item.title}</Text>
          <Icon style={{ marginTop: 3,  fontFamily: 'Montserrat-Regular', }} name="right" color="rgba(255, 255, 255, .9)" size={25} />
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  };

  export default RenderItem;