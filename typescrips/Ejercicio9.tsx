import React from 'react'
import { Text, View } from 'react-native';
function contarElementos(arreglo: number[]): number {
  return arreglo.length;
}

function contarMayoresDeEdad(edades: number[]): number {
  let contador = 0;

  for (const edad of edades) {
    if (edad >= 18) {
      contador++;
    }
  }

  return contador;
}

function contarMenoresDeEdad(edades: number[]): number {
  let contador = 0;

  for (const edad of edades) {
    if (edad < 18) {
      contador++;
    }
  }

  return contador;
}
export const Ejercicio9 = () => {
    const edades = [17, 23, 15, 30, 25, 19, 28, 16, 22, 35, 18, 29];

    const total = contarElementos(edades);
    const mayores = contarMayoresDeEdad(edades);
    const menores = contarMenoresDeEdad(edades);

    console.log(`Total de usuarios: ${total}`);
    console.log(`Mayores de edad: ${mayores}`);
    console.log(`Menores de edad: ${menores}`);
  return (
    <View>
      <Text>Revisar los logs</Text>
    </View>
  )
}
