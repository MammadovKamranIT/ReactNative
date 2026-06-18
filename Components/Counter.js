import {StyleSheet, Button, View, Text} from "react-native";
import React, {useState} from "react";


export default function Counter() {


    const [count, setcount] = useState(0);

    const [isVisible, setIsVisible] = useState(true);

    const toggleVisibility = () => {

        setIsVisible(previousState => !previousState);

    };


    return (


        <View style={styles.container}>


            {isVisible && (
            <Text>pressed {count} times</Text>)}


            <Button title='+1' onPress={() => setcount(count + 1)  }/>

            <Button  title={isVisible ? "Hide Text" : "Show Text"}
                     onPress={toggleVisibility} />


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

