import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import Timer from '@/components/Timer'
import TimerButton from '@/components/TimerButton'
import { globalStyles } from '@/styles/globalStyles'
import {router} from 'expo-router'
import ButtonsRow from '@/components/ButtonsRow'
import TimeReferences from '@/components/TimerReferences'
import TimerCard from '@/components/TimerCards'
import { useEffect, useContext, useState } from 'react'
import { UserContext} from '@/contexts/UserContext'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { getTasks } from '@/services/taskService'
const DATA = {
  timer: 1234567, //ms between starting time nad current time
  laps: [12345, 23456, 34567, 45678], //ms representing time intervals
}



export default function TimerScreen(){


  // const { task_id, task_name, } = useLocalSearchParams<{    
  //   task_id: string;
  //   task_name: string;
  // }>();

  // console.log('params', task_id, task_name)

const params = useLocalSearchParams();
console.log(typeof params)
console.log("Params:", JSON.stringify(params));
console.log("Value:", params?.user);

console.log("Is array:", Array.isArray(params.id));
  console.log(params.user)
  console.log(params.task_title)


    // const {task_id, task_title, subcategory_id, subcategory_name} = 
  return (
    <View style={styles.container}>
      <View style={styles.watchContainer}>
       
      <Timer
        interval={DATA.timer}/>
      </View>
      <ButtonsRow>
        <TimerButton
        title='start'
        color='#004D61'
        background='#F0F0F0'
        />
    
      <Pressable onPress={()=>{
          router.push({
            pathname: './timeSubmission/[id]'
          })
        }}>
          <TimerButton 
          title='Send'
          color='#F0F0F0'
          background='#004D61'
          /> 
      </Pressable>
     
      </ButtonsRow>
      <TimerCard/>
      
      
    </View>
  )
}



const styles = StyleSheet.create({
     
    container : {
        flex: 1,
        backgroundColor: '#BBDEFB',
        alignItems: 'center',
        paddingTop: 70,
        paddingHorizontal: 24
    },
    watchContainer: {
    backgroundColor: 'black',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D0D0D0',
    padding: 30,
    marginBottom: 20,
    boxShadow: '0 0 5px 5px #888',

  },
    
})
//Imagine border container where its black

//rnfes to make React Native boiler template