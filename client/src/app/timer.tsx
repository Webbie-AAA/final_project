import { StyleSheet, Text, View, Pressable } from 'react-native'
import Timer from '@/components/Timer'
import TimerButton from '@/components/TimerButton'
import {router} from 'expo-router'
import ButtonsRow from '@/components/ButtonsRow'
import TimeReferences from '@/components/TimerReferences'
import {useContext, useState, useRef, Component } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
const DATA = {
  timer: 1234567, //ms between starting time nad current time
}




export default function TimerScreen(){
  const params = useLocalSearchParams();
  const timerRef = useRef<Timer>(null)

  return (

    <View style={styles.container}>


      <TimeReferences 
        type='Subcategory'
        type_name={params.subcategory_name}
        />
      <TimeReferences 
        type='Task'
        type_name={params.task_title}
        />

      <View style={styles.watchContainer}>
       
      <Timer
        ref={timerRef}
        interval={DATA.timer}/>
      </View>
      <ButtonsRow>
        <TimerButton
        title='start'
        color='#004D61'
        background='#F0F0F0'
        onPress={() => {
              timerRef.current?.startTimer()
            }
          }
        />
        
          <TimerButton
          title='Send'
          color='#F0F0F0'
          background='#004D61'
          onPress={() => {
            timerRef.current?.stopTimer();

            router.push({
              pathname: './timeSubmission/[id]',
              params: {
                subcategory_id: params.subcategory_id,
                subcategory_title: params.subcategory_name,
                task_id: params.task,
                task_title: params.task_title
              }
                });
              }}
            />
                    
          

        </ButtonsRow>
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