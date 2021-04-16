import React, { useState } from 'react';
import { View, Text, StatusBar, useColorScheme, TouchableOpacity } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import RenderItem from './SlidesScreen/RenderItem';
import Slides from './SlidesScreen/Slides';
import { stylesMain } from './Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './Navigators/AuthNavigator';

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
        {/* <View style={[stylesMain.buttonCircle, {backgroundColor:"red"}]}>
          <Text style={{ color: "#fff"}}>Skip</Text>
          <Icon style={{ marginTop: 2 }} name="right" color="rgba(255, 255, 255, .9)" size={18} />
        </View> */}
      </TouchableOpacity>

    );
  };

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {showRealApp ? (
        <NavigationContainer>
          <RootStack.Navigator screenOptions={{ headerShown: false }}>
            <RootStack.Screen name={"AuthStack"} component={AuthNavigator} />
          </RootStack.Navigator>
        </NavigationContainer>
      ) : (
        <AppIntroSlider
          data={Slides}
          renderItem={RenderItem}
          onDone={onDone}
          dotStyle={{ backgroundColor: "#fff" }}
          activeDotStyle={{ backgroundColor: "#218757" }}
          showSkipButton={false}
          showNextButton={false}
          // renderSkipButton={_renderSkipButton}
        />
      )}
    </>
  );
};

export default App;