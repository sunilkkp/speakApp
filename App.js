import React, { useState } from 'react';
import { SafeAreaView, View, Text, Button, StatusBar, useColorScheme, TouchableOpacity } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import RenderItem from './SlidesScreen/RenderItem';
import Slides from './SlidesScreen/Slides';
import { stylesMain } from './Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const RootStack = createStackNavigator();

const App = () => {
  const [showRealApp, setShowRealApp] = useState(false);
  const isDarkMode = useColorScheme() === 'dark';

  const onDone = () => {
    setShowRealApp(true);
  };
  const onSkip = () => {
    setShowRealApp(true);
  };

  const _renderSkipButton = () => {
    return (
      <TouchableOpacity onPress={onSkip}>
        <View style={stylesMain.buttonCircle}>
          <Text style={{ color: "#fff" }}>Skip</Text>
          <Icon style={{ marginTop: 2 }} name="right" color="rgba(255, 255, 255, .9)" size={18} />
        </View>
      </TouchableOpacity>

    );
  };

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {showRealApp ? (
        <SafeAreaView style={stylesMain.container}>
          <View style={stylesMain.container}>
            <Text style={stylesMain.titleStyle}> Comming Soon</Text>
            <Button title="Back Slider again" onPress={() => setShowRealApp(false)} />
          </View>
        </SafeAreaView>
      ) : (
        <AppIntroSlider
          data={Slides}
          renderItem={RenderItem}
          onDone={onDone}
          dotStyle={{backgroundColor:"#fff"}}
          activeDotStyle={{backgroundColor:"#218757"}}
          showSkipButton={false}
          showNextButton={false}
          renderSkipButton={_renderSkipButton}
        />
      )}
    </>
  );
};

export default App;