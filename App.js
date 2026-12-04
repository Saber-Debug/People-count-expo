import { StyleSheet, Text, View, Pressable } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const MAX = 20;

  const addPerson = () => {
    if (count < MAX) {
      setCount(count + 1);
    }
  };

  function removePerson() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  const isFull = count === MAX;

    return (
      <View style={styles.container}>
        <Text style={styles.title}>นับคนเข้าห้องสมุด</Text>
        <Text style={styles.subtitle}>ที่นั่งทั้งหมด {MAX} ที่</Text>

        <View style={[styles.box, isFull && styles.boxFull]}>
          <Text style={styles.count}>{count}</Text>
          <Text style={styles.status}>
            {isFull ? 'เต็มแล้ว' : 'ว่าง ' + (MAX - count) + ' ที่'}
          </Text>
        </View>

        <View style={styles.row}>
          <Pressable style={[styles.btn, styles.btnOut]} onPress={removePerson}>
            <Text style={styles.btnText}>- ออก</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.btnIn]} onPress={addPerson}>
            <Text style={styles.btnText}>+ เข้า</Text>
          </Pressable>
        </View>

        <Pressable onPress={reset}>
          <Text style={styles.reset}>รีเซ็ต</Text>
        </Pressable>

        <StatusBar style="auto" />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#333',
    },
    subtitle: {
      fontSize: 16,
      color: '#666',
    },
    box: {
      width: 220,
      height: 220,
      backgroundColor: '#24de81',
      borderRadius: 110,
      alignItems: 'center',
      justifyContent: 'center',
    },
    count: {
      fontSize: 48,
      fontWeight: 'bold',
      color: '#fff',
    },
    status: {
      fontSize: 16,
      color: '#fff',
    },
    row: {
      flexDirection: 'row',
      gap: 16,
    },
    btn: {
      width: 130,
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
    },
    btnText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#fff',
    },
    btnIn: {
      backgroundColor: '#24de81',
    },
    btnOut: {
      backgroundColor: '#ff4d6d',
    },
    reset: {
      fontSize: 16,
      color: '#666',
      textDecorationLine: 'underline',
    },
    boxFull: {
      backgroundColor: '#ff4d6d',
    },
  });