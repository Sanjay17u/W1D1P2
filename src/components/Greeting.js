import React from 'react'
import { View, Text } from 'react-native'
import { StyleSheet } from 'react-native'
    
    
function Greeting(props) {
    return (
        <>
            <View style={styles.CardContainer}>
                <Text>Hello { props.username }</Text>
                <Text>Email: { props.email }</Text>
                <Text>PhoneNo: { props.PhoneNo }</Text>
            </View>
        </>
    )
}


export default Greeting


const styles = StyleSheet.create({
    CardContainer: {
        backgroundColor: 'white',
        display: 'flex',
        width: '50%',
        rowGap: 10,
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        margin: 10
    }
})