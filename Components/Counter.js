import {StyleSheet, Button, View, Text} from "react-native";
import React from "react";


export default function Counter() {


    const [count, setcount] = React.useState(0);


    return (


        <View style={styles.container}>


            <Text>pressed {count} times</Text>


            <Button title='+1' onPress={() => setcount(count + 1)}/>


        </View>


    )


}


const styles = StyleSheet.create({


    container: {


        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',


    },


});

