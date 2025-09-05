import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Caja azul */}
      <View style={[styles.box, styles.blueBox]}>
        <Text style={styles.blueText}>
          BIENVENIDOS A DESARROLLO DE APLICATIVOS MOVILES...
        </Text>
      </View>
      {/* Caja amarilla */}
      <View style={[styles.box, styles.yellowBox]}>
        <Text style={styles.yellowText}>
          <Text style={{ fontStyle: 'italic', fontWeight: 'bold', color: 'red' }}>
            Bienvenidos a desarrollo de aplicativos moviles...
          </Text>
        </Text>
      </View>
      {/* Caja verde */}
      <View style={[styles.box, styles.greenBox]}>
        <Text style={styles.greenText}>
          Bienvenidos a desarrollo de aplicativos moviles...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 4,
    justifyContent: 'center',
  },
  box: {
    flex: 1,
    marginVertical: 4,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  blueBox: {
    backgroundColor: 'blue',
  },
  yellowBox: {
    backgroundColor: 'yellow',
  },
  greenBox: {
    backgroundColor: 'yellowgreen',
  },
  blueText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
  },
  yellowText: {
    fontSize: 14,
    textAlign: 'center',
  },
  greenText: {
    color: '#bada55',
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
});
