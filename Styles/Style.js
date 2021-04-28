import { transform } from '@babel/core';
import { StyleSheet } from 'react-native';
import { red100 } from 'react-native-paper/lib/typescript/styles/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
export const stylesMain = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: 'center',
        alignItems: "center",
    },
    mainContent: {
        flex: 1,
        // alignItems: 'center',
        // justifyContent: 'space-around'
    },
    titleStyle: {
        padding: 10,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    paragraphStyle: {
        padding: 20,
        textAlign: 'center',
        fontSize: 16,
    },
    buttonCircle: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(0, 0, 0, .2)',
        borderRadius: 20,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        flexDirection: "row",
    },
    yellowButtton: {
        backgroundColor: "#DBEF1C",
        padding: 13,
        marginTop: 30,
        width: "75%",
        borderRadius: 25
    },
    yellowButtton2: {
        flexDirection: "row",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#F6F6F6",
        padding: 10,
        marginTop: 30,
        width: "75%",
        borderRadius: 25
    },
    buttonText: {
        alignSelf: "center",
        fontFamily: "Montserrat-Bold",
        color: "#464A85",
        fontSize: 14
    },
    title: {
        fontSize: 12,
        color: 'white',
        backgroundColor: 'transparent',
        marginTop: 7,
        fontFamily: 'Montserrat-Regular',
    },
    accountTitle: {
        color: "#fff",
        fontFamily: 'Montserrat-Bold',
        fontSize: 24,
    },
    bottomText: {
        color: "#fff",
        fontSize: 12
    },
    Card: {
        backgroundColor: "#fff",
        width: "85%",
        padding: 15,
        marginBottom: 20,
        paddingBottom: 30,
        borderRadius: 7,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    backImage: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'transparent'
    },
    checkBox: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 30
    },
    boxTitle: {
        fontFamily: "Montserrat-Light",
        color: "#9395B6",
        fontSize: 14,
        marginTop: 7
    },
    acountTitle: {
        fontFamily: 'Montserrat-Thin',
        color: "#464A85",
        fontSize: 12
    },
    meetText: {
        color: "#F6F6F6",
        fontFamily: "Montserrat-Bold",
        fontSize: 48,
        textAlign: "center"
    },
    emailInput: {
        fontFamily: "Montserrat-Bold",
        color: "#C5C5C5",
        paddingLeft: 10,
        paddingBottom: 5,
        fontSize: 14
    },
    inputBorder: {
        borderBottomWidth: 2,
        borderBottomColor: "#C5C5C5",
        marginTop: 20
    },
    pickerStyle: {
        borderBottomWidth: 2,
        width: 80,
        height: 40,
        marginLeft: 5,
        borderBottomColor: "#464A85"
    },
    pickerText: {
        fontSize: 14,
        color: "#464A85",
        fontFamily: "Montserrat-Medium"
    },
    bottonBUtton: {
        backgroundColor: "#DBEF1C",
        position: "absolute",
        width: "70%",
        padding: 13,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
        bottom: 0,
        borderRadius: 25
    },
    bottonLogin: {
        backgroundColor: "#DBEF1C",
        padding: 15,
        borderRadius: 25,
        marginTop: 30
    },
    bottmButn: {
        color: "#464A85",
        fontFamily: "Montserrat-Bold",
        textAlign: "center"
    },
    bookText: {
        fontFamily: "Montserrat-Regular",
        fontSize: 12,
        textAlign: "center",
        color: "#F6F6F6"
    },
    meetButton: {
        borderWidth: 2,
        width: "75%",
        borderRadius: 25,
        borderColor: "#F6F6F6",
        padding: 14,
        marginTop: 60
    },
    // 
    // 19/04 edit css
    // 
    mainContnet1: {
        paddingRight: 30,
        paddingLeft: 30,
        flex: 1
    },
    heading1: {
        color: '#464A85',
        paddingTop: 40,
        fontSize: 36,
        fontFamily: 'Montserrat-Bold'
    },
    heading2: {
        color: '#D1D2DD',
        fontSize: 30,
        paddingTop: 20,
        fontFamily: 'Montserrat-Bold'
    },
    touchCard1: {
        borderWidth: 4,
        borderRadius: 36,
        borderColor: "#464A85",
        padding: 10,
        backgroundColor: '#464A85',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    subHeading1: {
        fontFamily: 'Montserrat-Bold',
        fontSize: 16,
        color: '#F6F6F6',
    },
    subHeading2: {
        color: '#464A85',
        fontSize: 18,
        fontFamily: "Montserrat-Medium",
    },
    subHeading3: {
        fontFamily: "Montserrat-Bold",
        fontSize: 18,
        color: '#464A85'
    },
    singlelineBorder: {
        borderBottomColor: '#ECECEC',
        borderBottomWidth: 2,
        marginTop: 13,
        marginBottom: 18,
        marginHorizontal: 20
    },
    imgBoxStyle: {
        backgroundColor: '#464A85',
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.20,
        shadowRadius: 1.41,

        elevation: 2,
    },
    cardDemo: {
        borderWidth: 2,
        borderRadius: 36,
        borderColor: "#464A85",
        flexDirection: 'column',
        justifyContent: 'space-between',
        // backgroundColor:'transparent',
        borderColor: "#000000",
        shadowColor: "#fff",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,

        elevation: 11,
    },
    crdNo:{
        borderWidth:2, 
        borderRadius:25, 
        marginTop:20
    },
    cardDemopart1: {
        flexDirection: 'row',
        backgroundColor: '#010101',
        justifyContent: 'space-around',
        borderTopLeftRadius: 36,
        borderTopRightRadius: 36
    },
    creditValue: {
        fontFamily: 'Montserrat-Medium',
        fontSize: 14,
        color: '#F6F6F6',
        paddingTop: 50
    },
    paragraph1: {
        fontFamily: 'Montserrat-Regular',
        fontSize: 12,
        color: '#464A85',
    },
    arrowBtn: {
        marginTop: 40,
        borderWidth: 2,
        padding: 10,
        borderRadius: 36,
        borderColor: '#9EA0BD',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'green',
        position: "relative",
    },
    arrowBtn1: {
        marginTop: 40,
        borderWidth: 2,
        padding: 10,
        borderRadius: 36,
        backgroundColor: '#F6F6F6',
        position: "relative",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        
        elevation: 24,
    },
    container__arrow: {
        height: 16,
        width: 16,
        backgroundColor: '#F6F6F6',
        position: 'absolute',
    },
    container__arrow_tr: {
        top: -9,
        borderLeftWidth: 2,
        borderLeftColor: '#9EA0BD',
        borderTopWidth: 2,
        borderTopColor: '#9EA0BD',
        transform: [{ translateX: -50 }, { rotate: '45deg' }]
    },
    arrowBtnTxt: {
        alignSelf: "center",
        fontFamily: "Montserrat-Bold",
        color: "#9EA0BD",
        fontSize: 14
    },
    settingboxStyle: {
        height: 66,
        borderRadius: 12,
        backgroundColor: '#EAEAEA',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 25,
        paddingRight: 25
    },
    profileHeading: {
        fontFamily: "Montserrat-Bold",
        fontSize: 24,
        color: '#464A85'
    },
    upcomingBox: {
        backgroundColor: '#FEFEFE',
        borderRadius: 12,
        padding: 20,
        margin: 15,
        marginLeft: 10,
        marginRight: 10,
        shadowColor: '#EAEAEA',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,

        elevation: 12,
    },
    upcomingText: {
        fontFamily: "Montserrat-Medium",
        fontSize: 13,
        color: '#7D80A9'
    },
    overlayStyle: {
        width: '90%',
        paddingHorizontal:8,
        paddingVertical: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    editButtton: {
        marginTop:30, 
        borderWidth:1, 
        borderColor:"#BFBFC0", 
        padding:5, 
        borderRadius:15, 
        paddingHorizontal:30
    },
    cardBody: { 
        color: "#B9B9B9", 
        fontSize: 16, 
        fontFamily:"Montserrat-Bold" 
    },
    overCard:{ 
        backgroundColor: "#2B2B2C", 
        margin: 25, 
        borderRadius: 10, 
        padding: 25, 
        marginTop: 20 
    },
    creditValue1Space: {
        paddingTop: 10, paddingBottom: 10
    },
    creditValue1: {
        paddingBottom:10,
        fontFamily: 'Montserrat-Medium',
        fontSize: 14,
        color: '#C1C2D4',
    },
    creditbtn1: {
        fontFamily: 'Montserrat-Bold',
        fontSize: 14,
        color: '#F6F6F6',
    },
    popschedule: {
        borderColor: '#fff',
        paddingHorizontal: 15,
        borderRadius: 36,
        borderWidth: 2,
        padding: 7
    },
    detailsMain: {
        padding: 20,
        paddingTop: 0,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    headerText: {
        color: "#464A85",
        fontFamily: "Montserrat-Medium",
        fontSize: 18,
        textAlign: "left"
    },
    detailCard: {
        backgroundColor: "#464A85",
        padding: 35,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
        bottom: 0,
        borderRadius: 15,
        paddingTop: 60,
        paddingBottom: 60,
        marginTop: 20
    },
    cardBorder: {
        borderBottomWidth: 1,
        width: "80%",
        borderColor: "#E6E6E6",
        position: "absolute",
        top: 0,
        bottom: 150
    },
    cardTextBaisic: {
        fontFamily: "Montserrat-Bold",
        fontSize: 20,
        color: "#464A85"
    },
    cardTextBottom: {
        fontFamily: "Montserrat-Medium",
        fontSize: 14,
        color: "#464A85"
    },
    TourText: {
        color: "#B4B5CB",
        fontFamily: "Montserrat-Regular",
        fontSize: 12,
        width: 205
    },
    actionStyle: {
        fontFamily: "Montserrat-Bold",
        fontSize: 20,
        marginLeft: 10
    },
    actionTitle: {
        color: "#ACACAC",
        fontFamily: "Montserrat-Medium"
    },
    actionTextMain: {
        color: "#7B7EA7",
        fontFamily: "Montserrat-Bold",
        fontSize: 17
    },
    dropPiker: {
        borderWidth: 1,
        margin: 20,
        marginTop: 0,
        borderColor: "#B6B6B6",
        borderRadius: 10,
        padding: 10
    },
    totalText: {
        fontFamily: "Montserrat-Medium",
        color: "#b6b6b6",
        fontSize: 12
    },
    amuntText: {
        fontFamily: "Montserrat-Bold",
        color: "#7B7EA7",
        fontSize: 18
    },
    checkButton: {
        margin: 40,
        marginTop: 50,
        borderWidth: 2,
        borderColor: "#2F095E",
        padding: 13,
        borderRadius: 25
    },
    finisedText: {
        fontFamily: "Montserrat-Medium",
        fontSize: 12,
        textAlign: "center",
        color: "#b0b1c9"
    },
    featureBoxStyle: {
        alignSelf: "flex-start",
        fontFamily: "Montserrat-Regular",
        fontSize: 14,
        color: "#464A85"
    },
    calendarButton: {
        backgroundColor: "#464A85",
        padding: 5,
        paddingHorizontal: 10,
        borderRadius: 20
    },
    calendarButton1: {
        backgroundColor: "#fff",
        padding: 5,
        borderWidth: 1.5,
        borderColor: "#8C8FB2",
        paddingHorizontal: 10,
        borderRadius: 20
    },
    overlayStyle1: {
        padding: 20,
        marginTop: 10,
        paddingTop: 0,
        flexDirection: "row",
        justifyContent: "space-between"
    },
    creaeterPakage: { 
        borderRadius: 36, 
        backgroundColor: '#C4C4C4', 
        flexDirection: 'row', 
        justifyContent: 'center', 
        textAlignVertical: 'center' 
    },

    detailCardActive: {
        backgroundColor: "#464A85",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
        bottom: 0,
        borderRadius: 15,
        padding:30,
        paddingTop:20,
        paddingVertical:50,
        marginTop:50
    },

    activeTex: {
        alignItems:"center", 
        backgroundColor:"#c4c4c4", 
        margin:10, 
        borderRadius:10, 
        padding:4, 
        paddingHorizontal:20
    },
    
    // 22/04
    subsettingbox: {
        borderRadius: 14,
        padding: 20,
        backgroundColor: '#F6F6F6',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 3,
    },
    subboxTxtlabel: {
        color: '#7B7EA7',
        fontFamily: "Montserrat-Medium",
        fontSize: 14,
    },
    subboxTxt: {
        color: '#7B7EA7',
        fontFamily: "Montserrat-Medium",
        fontSize: 14,
        width:160
    },
    subboxTouch: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingBottom: 10
    },
    contactBox:{
        flexDirection:'row',
        alignItems:'flex-start', 
        padding:8,
        paddingBottom:20
    },
    contacthalfcircle:{
        overflow: 'hidden', 
        position : 'absolute',
        borderTopLeftRadius:180,
        borderTopRightRadius:180, 
        backgroundColor:'#F6F6F6', 
        
    },
    contactIcon:{
        marginRight:15, 
        textAlignVertical:'center'
    },
    contactsubheading:{
            fontFamily: "Montserrat-Medium",
            fontSize:12,
            color: "#464A85"
    },
    contactheading:{
        fontFamily: "Montserrat-Bold",
        fontSize: 16,
        color: '#464A85'
    }
})