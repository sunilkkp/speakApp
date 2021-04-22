import React, { useState } from "react";
import { Dimensions } from 'react-native';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { stylesMain } from '../Styles/Style';
import Icon from 'react-native-vector-icons/AntDesign';
import ToggleSwitch from 'toggle-switch-react-native';
import { Input, Overlay } from 'react-native-elements';
import * as RNLocalize from 'react-native-localize'
const SettingSetting = () => {
    const windowWidth = Dimensions.get('window').width;
    const [visibleCal, setVisibleCal] = useState(false)
    const translationGetters = {
        en: () => ,
        // nl: () => require('./src/translations/nl.json')
      }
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
                            <Text style={[stylesMain.subboxTxt]}>5.101.0 (v5.101.0)</Text>
                        </View>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 20, padding: 20 }}>
                    <View style={[stylesMain.subsettingbox]}>
                        <Text style={[stylesMain.creditValue1, { alignSelf: 'center' }]}>Settings</Text>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Calendar Reminder</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[stylesMain.subboxTxt]}>60min</Text>
                                <Icon style={{ paddingTop: 2 }} name="right" size={18} color="#464A85" />
                            </View>
                        </View>

                        <TouchableOpacity onPress={() => { setVisibleCal(true) }} style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Language</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={[stylesMain.subboxTxt]}>English</Text>
                                <Icon style={{ paddingTop: 2 }} name="right" size={18} color="#464A85" />
                            </View>
                        </TouchableOpacity>

                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Set confirmation emails</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={false}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => console.log("changed to : ", isOn)}
                                />
                            </View>
                        </View>

                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Clear setting</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={true}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => console.log("changed to : ", isOn)}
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
                                    isOn={false}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => console.log("changed to : ", isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Prompt me to sign in to class</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={false}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => console.log("changed to : ", isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Allow access to calender</Text>
                            <View>
                                <ToggleSwitch
                                    isOn={true}
                                    onColor="#464A85"
                                    offColor="#E2E2E2"
                                    size="medium"
                                    onToggle={isOn => console.log("changed to : ", isOn)}
                                />
                            </View>
                        </View>
                        <View style={[stylesMain.subboxTouch]}>
                            <Text style={[stylesMain.subboxTxt]}>Log Out</Text>
                        </View>
                    </View>
                </View>
                <Overlay overlayStyle={[{ backgroundColor: '#E2E2E2', flex: 1, width: windowWidth }]} isVisible={visibleCal} onBackdropPress={() => setVisibleCal({ visibleCal: !visibleCal })}>
                    <ScrollView>
                        <View style={[{backgroundColor: '#E2E2E2', }]}>
                            <View >
                                <TouchableOpacity style={{ alignItems: 'flex-start' }} onPress={() => { setVisibleCal(false) }}  >
                                    <Icon name="arrowleft" size={25} color="#464A85" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View>

                        </View>
                    </ScrollView>
                </Overlay>
            </ScrollView>
        </SafeAreaView>
    )
}

export default SettingSetting