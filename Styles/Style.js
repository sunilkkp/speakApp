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
    yellowButtton:{
        backgroundColor:"#DBEF1C",
        padding:13, 
        marginTop:30, 
        width:"75%", 
        borderRadius:25
    },
    yellowButtton2:{
        flexDirection:"row",
        justifyContent:"center",
        borderWidth:1,
        borderColor:"#F6F6F6",
        padding:10, 
        marginTop:30, 
        width:"75%", 
        borderRadius:25
    },
    buttonText:{
        alignSelf:"center", 
        fontFamily:"Montserrat-Bold", 
        color:"#464A85", 
        fontSize:14
    },
    title: {
        fontSize: 12,
        color: 'white',
        backgroundColor: 'transparent',
        marginTop: 7,
        fontFamily: 'Montserrat-Regular',
    },
    accountTitle: { 
        color:"#fff", 
        fontFamily:'Montserrat-Bold',
        fontSize:24
    },
    bottomText: {
        color:"#fff", 
        fontSize:12
    }
})