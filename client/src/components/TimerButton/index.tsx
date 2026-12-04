import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {router} from 'expo-router'

type TimerButtonProp = {
    title: string;
    color: string;
    background: string;
}
const TimerButton = (props: TimerButtonProp) => {
  return (

    <View style={[styles.button, {backgroundColor: props.background}]}>
      <Text style={[styles.buttonTitle, {color:props.color}]}>{props.title}</Text>
    </View>

  )
}

export default TimerButton

const styles = StyleSheet.create({
  button: {
    marginTop: 30,
    width: 118,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 14,
    justifyContent: 'center',
    alignContent: 'center',
    boxShadow: '3px 5px 5px 5px #28283d',
    backgroundImage: 'radial-gradient(93% 87% at 87% 89%, rgba(224, 211, 211, 0.2) 0%, transparent 86.18%), radial-gradient(66% 66% at 26% 20%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 69.79%, rgba(255, 255, 255, 0) 100%)',
    padding: '15px 25px',
    paddingBlockEnd: 15,
    marginInlineEnd: 15,
    marginInlineStart: 15
    
  },
  buttonTitle:{
    fontSize: 23,
    fontFamily: 'CerebriSans-Regular,-apple-system,system-ui,Roboto,sans-serif',
    fontWeight: 'bold',
    cursor: 'pointer',

  },
  


})


// // <!-- HTML !-->
// // <button class="button-33" role="button">Button 33</button>

// // /* CSS */
// // .button-33 {



// //   color: green;
// //   cursor: pointer;
// //   display: inline-block;
// //   font-family: CerebriSans-Regular,-apple-system,system-ui,Roboto,sans-serif;
// //   padding: 7px 20px;
// //   text-align: center;
// //   text-decoration: none;
// //   transition: all 250ms; ***
// //   border: 0;
// //   font-size: 16px;
// //   user-select: none;
// //   -webkit-user-select: none;
// //   touch-action: manipulation;
// // }

// // .button-33:hover {
// //   box-shadow: rgba(44,187,99,.35) 0 -25px 18px -14px inset,rgba(44,187,99,.25) 0 1px 2px,rgba(44,187,99,.25) 0 2px 4px,rgba(44,187,99,.25) 0 4px 8px,rgba(44,187,99,.25) 0 8px 16px,rgba(44,187,99,.25) 0 16px 32px;
// //   transform: scale(1.05) rotate(-1deg);
// // }

// <!-- HTML !-->
// <button class="button-91" role="button">Button 91</button>

// /* CSS */
// .button-91 {
//   color: #fff;
//   padding: 15px 25px;

//   ;
//   px;
//   font-weight: bold;
//   font-size: 16px;

//   border: 0;

//   user-select: none;
//   -webkit-user-select: none;
//   touch-action: manipulation;

//   cursor: pointer;
// }