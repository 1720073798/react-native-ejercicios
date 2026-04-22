import { StyleSheet, Text, View } from 'react-native';
import { Ejercico1 } from './typescrips/Ejercicio1';
import { Ejercicio2 } from './typescrips/Ejercicio2';
import { Ejercicio3 } from './typescrips/Ejercicio3';
import { Ejercicio4 } from './typescrips/Ejercicio4';
import { Ejercicio5 } from './typescrips/Ejercicio5';
import { Ejercicio6 } from './typescrips/Ejercicio6';
import { Ejercicio7 } from './typescrips/Ejercicio7';
import { Ejercicios8 } from './typescrips/Ejercicios8';
import { Ejercicio9 } from './typescrips/Ejercicio9';
import { Ejercicio10 } from './typescrips/Ejercicio10';

export default function App() {
  return (
    <View style={styles.container}>
      {/*<Ejercico1/>*/}
      {/*<Ejercicio2/>*/}
      {/*<Ejercicio3/>*/}
      {/*<Ejercicio4/>*/}
      {/*<Ejercicio5/>*/}
      {/*<Ejercicio6/>*/}
      {/*<Ejercicio7/>*/}
      {/*<Ejercicio8/>*/}
      {/*<Ejercicio9/>*/}
      <Ejercicio10/>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
