import React, { useState } from "react";
import { Dimensions } from 'react-native';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, Switch, Modal } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import ToggleSwitch from 'toggle-switch-react-native';
import { Input, Overlay } from 'react-native-elements';


Icon.loadFont();

const OPTIONS = ['English','Portuguese','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','Lorem ipsum dolor','English','Portuguese','US','Hindi'];
const OPTIONSTIME = ['none','60min','55min','50min','40min','35min','30min'];
const SettingSetting = ({navigation}) => {
    const windowWidth = Dimensions.get('window').width;
    const [chooseLang, setshooseLang] = useState('English');
    const [visibleLang, setVisibleLang] = useState(false);
    const [selectedValueLang, setselectedValueLang] = useState('5');
    const [selectedValueTime, setselectedValueTime] = useState('5');
    const changeModalVisibility = (bool)=>{
        setVisibleLang(bool)
    }
    const changeModalVisibilityTime = (bool)=>{
        setVisibleTime(bool)
    }
    const onPressLang = (option,index)=>{
        setselectedValueLang(index)
        setData(option)
    }
    const setData = (option)=>{
        setVisibleLang(false)
        setshooseLang(option)
    }
    const [onDefaultClearSetting, setonDefaultClearSetting] = useState(false);
    const [onDefaultEmail, setonDefaultEmail] = useState(false);
    const [onDefaultReviewVisit, setonDefaultReviewVisit] = useState(false);
    const [onDefaultPrompt, setonDefaultPrompt] = useState(false);
    const [onDefaultAccessCalender, setonDefaultAccessCalender] = useState(false);
    const switchClearSetting=(value)=>{
        const toggleValue = (value==false ? false:true)
        setonDefaultClearSetting(toggleValue)
    }
    const switchEmail=(value)=>{
        const toggleValue = (value==false ? false:true)
        setonDefaultEmail(toggleValue)
    }
    const switchReviewVisit=(value)=>{
        const toggleValue = (value==false ? false:true)
        setonDefaultReviewVisit(toggleValue)
    }
    const switchPrompt=(value)=>{
        const toggleValue = (value==false ? false:true)
        setonDefaultPrompt(toggleValue)
    }
    const switchAccessCalender=(value)=>{
        const toggleValue = (value==false ? false:true)
        setonDefaultAccessCalender(toggleValue)
    }

    const option = OPTIONS.map((item, index)=>{
        return(
            <TouchableOpacity key ={index} onPress={()=>onPressLang(item,index)}>
                <View style={{justifyContent:'space-between',width:windowWidth,flexDirection:'row', padding:10 }}>
                    <Text >{item}</Text>
                    <Text style={{display:'none'}}>{selectedValueLang}</Text>
                    <Icon style={[index === selectedValueLang ? {display:'flex'} : {display:'none'}]} name="check"  size={18} color="#464A85" />
                </View>
            </TouchableOpacity>
        )
    })
    // 
    const [chooseTime, setshooseTime] = useState('60min');
    const [visibleTime, setVisibleTime] = useState(false);
    const onPressTime = (optionTime,index)=>{
        setselectedValueTime(index)
        setTime(optionTime)
    }
    const setTime = (optionTime)=>{
        setVisibleTime(false)
        setshooseTime(optionTime)
    }
    
    const optionTime = OPTIONSTIME.map((item, index)=>{
        return(
            <TouchableOpacity key ={index} onPress={()=>onPressTime(item,index)}>
                <View style={{justifyContent:'space-between',width:windowWidth,flexDirection:'row', padding:10, }}>
                    <Text >{item}</Text>
                    <Text style={{display:'none'}}>{selectedValueTime}</Text>
                    <Icon style={index === selectedValueTime ? {display:'flex'} : {display:'none'}}  name="check" id={'iconId'+index} size={18} color="#464A85" />
                </View>
            </TouchableOpacity>
        )
    })
    // 

    //
    return (
        <SafeAreaView style={[stylesMain.mainContent, { backgroundColor: '#F6F6F6' }]} >
            <ScrollView>
                <View style={[{ width: windowWidth, flexDirection: 'column', justifyContent: 'center', backgroundColor: '#D5D6DD', }]}>
                    <View style={[{ flexDirection: 'row', padding: 15 }]}>
                        <View style={{ flex: 0.4 }}>
                            <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => navigation.goBack()}>
                                <Icon name="arrowleft" size={25} color="#464A85" />
                            </TouchableOpacity>
                        </View>
                        <View style={{ flex: 0.6 }}>
                            <Text style={[stylesMain.headerText, { alignItems: 'center' }]}>Settings</Text>
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 20, padding: 20 }}>
                    <View style={[stylesMain.subsettingbox]}>
                        <Text style={[stylesMain.creditValue1, { alignSelf: 'center' }]}>Support</Text>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>FAQ</Text>
                            <Icon style={{ paddingTop: 2 }} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Mindbody Privacy Policy</Text>
                            <Icon style={{ paddingTop: 2 }} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Speak Privacy Policy</Text>
                            <Icon style={{ paddingTop: 2 }} name="right" size={18} color="#464A85" />
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Version</Text>
                            <Text style={[stylesMain.subboxTxtlabel]}>5.101.0 (v5.101.0)</Text>
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 20, padding: 20 }}>
                    <View style={[stylesMain.subsettingbox]}>
                        <Text style={[stylesMain.creditValue1, { alignSelf: 'center' }]}>Settings</Text>
                    <TouchableOpacity onPress={() => { changeModalVisibilityTime(true) }} style={[stylesMain.subboxTouch]}>   
                            <Text style={[stylesMain.subboxTxt]}>Calendar Reminder</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[stylesMain.subboxTxtlabel]}>{chooseTime}</Text>
                                <Icon style={{ paddingTop: 0.1 }} name="right" size={18} color="#464A85" />
                        </View>
                    </TouchableOpacity>
                        <TouchableOpacity onPress={() => { changeModalVisibility(true) }} style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Language</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[stylesMain.subboxTxtlabel]}>{chooseLang}</Text>
                                <Icon style={{ paddingTop: 0.1 }} name="right" size={18} color="#464A85" />
                            </View>
                        </TouchableOpacity>

                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Set confirmation emails</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={onDefaultEmail}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => switchEmail(isOn)}
                                />
                            </View>
                        </View>

                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Clear setting</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={onDefaultClearSetting}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => switchClearSetting(isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Log Out</Text>
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 20, padding: 20 }}>
                    <View style={[stylesMain.subsettingbox]}>
                        <Text style={[stylesMain.creditValue1, { alignSelf: 'center' }]}>Permission</Text>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Prompt me to review visits</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={onDefaultReviewVisit}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => switchReviewVisit(isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Prompt me to sign in to class</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={onDefaultPrompt}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => switchPrompt(isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Allow access to calender</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={onDefaultAccessCalender}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => switchAccessCalender(isOn)}
                                />
                            </View>
                        </View>
                    </View>
                </View>
                <Overlay overlayStyle={[{ backgroundColor: '#F6F6F6',  width: windowWidth,margin: 0, padding: 0}]}  isVisible={visibleLang} onBackdropPress={() => setVisibleLang({ visibleLang: !visibleLang })}>
                    <ScrollView>
                        <View style={[{backgroundColor: '#DFE0E7', width:windowWidth ,paddingTop:12,paddingBottom:12, paddingHorizontal:10}]}>
                            <View >
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => { setVisibleLang(false) }}  >
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View >
                        <TouchableOpacity >
                            <View >
                            <Text >{option}</Text>
                            </View>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </Overlay>

                <Overlay overlayStyle={[{ backgroundColor: '#F6F6F6', flex: 1, width: windowWidth,margin: 0, padding: 0}]} isVisible={visibleTime} onBackdropPress={() => setVisibleTime({ visibleTime: !visibleTime })}>
                    <ScrollView>
                        <View style={[{backgroundColor: '#DFE0E7',paddingHorizontal:10}]}>
                            <View >
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => { setVisibleTime(false) }}  >
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View >
                        <TouchableOpacity >
                            <View >
                            <Text >{optionTime}</Text>
                            </View>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </Overlay>
            </ScrollView>
        </SafeAreaView>
    )
}

export default SettingSetting