import {View, Text, TextInput, Touchable, StyleSheet, TouchableOpacity}from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from 'react'

export default function Add(){

    const[name, setName] = useState("")
    const[price, setPrice] = useState("")
    const[allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [])

    async function loadSnack() {
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
        setAllSnack(JSON.parse(data))
        }
    }

    async function addSnack() {
        const snack = {
            snackName : name,
            snackPrice : price
        }

        console.log(snack)

        const newSnack = [...allSnack,snack]
        await AsyncStorage.setItem("snack",JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }

    return(
        <View>
            <Text>เพิ่มข้อมูล {name} | {price} </Text>

            <TextInput style={myStyle.i} value={name} onChangeText={setName}/>

            <TextInput style={myStyle.i} value={price} onChangeText={setPrice}/>

            <TouchableOpacity onPress={addSnack}>
                <Text>บันทึก</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyle = StyleSheet.create({
  i: {
    width: "85%",
    height: 52,
    backgroundColor: "#FFF1F5",   
    borderRadius: 16,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#9D174D",             

    borderWidth: 1,
    borderColor: "#FBCFE8",       

    shadowColor: "#EC4899",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,

    marginBottom: 18,
  },
});


