import React, { useState } from 'react';
import { ImageBackground, Dimensions, Text } from 'react-native';
import { stylesMain } from '../Styles/Style';

const RenderItem = ({ item }) => {
    let ScreenHeight = Dimensions.get("window").height;
    return (
      <ImageBackground style={[ stylesMain.mainContent,{ width: '100%', height: ScreenHeight }, ]} source={item.backgroundImage}></ImageBackground>
    );
  };

  export default RenderItem;