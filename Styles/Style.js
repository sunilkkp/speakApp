import { StyleSheet } from 'react-native';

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
        fontSize: 24
    },
    bottomText: {
        color: "#fff",
        fontSize: 12
    },
    Card: {
        backgroundColor: "#fff",
        width: "85%",
        padding: 15,
        marginBottom:20,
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
        flex:1, 
        justifyContent:"center", 
        alignItems:"center",
        backgroundColor: 'transparent'
    },
    checkBox: {
        flexDirection:"row", 
        justifyContent:"center", 
        marginTop:30
    },
    boxTitle:{
        fontFamily:"Montserrat-Light", 
        color:"#9395B6", 
        fontSize:14,
        marginTop:7
    },
    acountTitle:{ 
        fontFamily: 'Montserrat-Thin', 
        color: "#464A85", 
        fontSize: 12 
    },
    meetText: {
        color:"#F6F6F6", 
        fontFamily:"Montserrat-Bold", 
        fontSize:48, 
        textAlign:"center"
    },
    emailInput:{
        fontFamily:"Montserrat-Bold", 
        color:"#C5C5C5", 
        paddingLeft:10,
        paddingBottom:5, 
        fontSize:14
    },
    inputBorder: {
        borderBottomWidth:2, 
        borderBottomColor:"#C5C5C5",
        marginTop:20
    },
    pickerStyle: { 
        borderBottomWidth: 2, 
        width: 80, 
        height:40, 
        marginLeft: 5,
        borderBottomColor:"#464A85" 
    },
    pickerText: { 
        fontSize: 14, 
        color: "#464A85", 
        fontFamily:"Montserrat-Medium" 
    },
    bottonBUtton:{
        backgroundColor:"#DBEF1C", 
        position:"absolute",
        width: "70%",
        padding:13,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
        bottom:0,
        borderRadius:25
    },
    bottonLogin:{
        backgroundColor:"#DBEF1C",
        padding:15,
        borderRadius:25,
        marginTop:40
    },
    bottmButn: {
        color:"#464A85", 
        fontFamily:"Montserrat-Bold", 
        textAlign:"center"
    },
    bookText: {
        fontFamily:"Montserrat-Regular", 
        fontSize:12, 
        textAlign:"center", 
        color:"#F6F6F6"
    },
    meetButton:{
        borderWidth:2,
        width:"75%",
        borderRadius:25,
        borderColor:"#F6F6F6",
        padding:14,
        marginTop:60
    },
    headerText: {
        color:"#464A85", 
        fontFamily:"Montserrat-Medium", 
        fontSize:18,
        textAlign:"left"
    },
    detailsMain: { 
        padding: 20, 
        flexDirection: "row", 
        alignItems:"center", 
        justifyContent: "space-between" 
    },
    detailCard: {
        backgroundColor:"#464A85", 
        padding:35,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
        bottom:0,
        borderRadius:15,
        paddingTop:60,
        paddingBottom:60,
        marginTop:20
    },
    cardBorder: {
        borderBottomWidth:1, 
        width:"80%", 
        borderColor:"#E6E6E6",
        position:"absolute",
        top:0,
        bottom:150
    },
    cardTextBottom: {
        fontFamily:"Montserrat-Medium", 
        fontSize:14, 
        color:"#464A85"
    },
    cardTextBaisic:{
        fontFamily:"Montserrat-Bold", 
        fontSize:20, 
        color:"#464A85"
    }, 
    featureBoxStyle: {
        alignSelf: "flex-start", 
        fontFamily:"Montserrat-Regular", 
        fontSize:14, 
        color:"#464A85"
    },
    actionStyle: {
        fontFamily:"Montserrat-Bold", 
        fontSize:20, 
        marginLeft:10
    },
    actionTitle:{
        color:"#ACACAC", 
        fontFamily:"Montserrat-Medium"
    },
    actionTextMain:{
        color:"#7B7EA7", 
        fontFamily:"Montserrat-Bold", 
        fontSize:17
    },
    dropPiker: {
        borderWidth:1, 
        margin:20, 
        marginTop:0,
        borderColor:"#B6B6B6",
        borderRadius:10,
        padding:10
    },
    totalText: {
        fontFamily:"Montserrat-Medium", 
        color:"#b6b6b6", 
        fontSize:12
    },
    amuntText: {
        fontFamily:"Montserrat-Bold", 
        color:"#7B7EA7", 
        fontSize:18
    },
    checkButton:{
        margin:40,
        marginTop:50,
        borderWidth:2,
        borderColor:"#2F095E",
        padding:13,
        borderRadius:25
    },
    finisedText: {
        fontFamily:"Montserrat-Medium", 
        fontSize:12, 
        textAlign:"center", 
        color:"#b0b1c9"
    },
    calendarButton: {
        backgroundColor:"#464A85", 
        padding:5, 
        paddingHorizontal:10, 
        borderRadius:20
    },
    calendarButton1: {
        backgroundColor:"#fff", 
        padding:5, 
        borderWidth:1.5,
        borderColor:"#8C8FB2",
        paddingHorizontal:10, 
        borderRadius:20
    },
    overlayStyle: { 
        padding: 20, 
        marginTop: 10, 
        paddingTop: 0, 
        flexDirection:"row", 
        justifyContent:"space-between" 
    },
    TourText: {
        color:"#B4B5CB", 
        fontFamily:"Montserrat-Regular", 
        fontSize:12,
        width:205
    }
})