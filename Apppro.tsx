import React, { JSX } from 'react';
import{
    View,
    Text,
    StyleSheet,
    useColorScheme
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
function Apppro():JSX.Element{
    const IsDark =useColorScheme()==='dark';
    return(
        <SafeAreaView  style={styles.container}>
        <View>
            <Text style={IsDark?styles.white : styles.black}>Hello! Master</Text>
        </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:"center",
    },
    white:{
        color:'#FFFFFF',
        fontSize:30,
    },
    black:{
        color:'#000000',
        fontSize:30,
    }
})
export default Apppro;