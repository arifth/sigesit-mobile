import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import colors from "../../styles/colors";

const ButtonComp = ({ title,onPress }) => {
    return <View style={styles.container}>
        <TouchableOpacity onPress={onPress} style={styles.button}>
            <Text style={styles.textButton}>{title}</Text>
        </TouchableOpacity>
    </View>
}

export default ButtonComp;

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginTop: 15
    },
    button: {
        backgroundColor: colors.primary,
        width: Dimensions.get('screen').width * 0.90,
        height: 48,
        borderRadius: 10
    },
    textButton: {
        color: colors.white,
        textAlign: 'center',marginTop:15,
        fontFamily:'Poppins-Regular'
    }
})