import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../redux/counterSlice'

const Instagram = () => {
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()


  const handaleIncrement = () => {
    dispatch(increment())
  }

  const handaleDcrrement = () => {
    dispatch(decrement())
  }

  const handaleReset = () => {
    dispatch(reset())
  }
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Instagram</Text>
      <Text style={{ color: "red" }}>{count}</Text>
      <Button title='increment' onPress={handaleIncrement}></Button>
      <Button title='decrement' onPress={handaleDcrrement}></Button>
      <Button title='reset' onPress={handaleReset}></Button>

    </View>
  )
}

export default Instagram

const styles = StyleSheet.create({})