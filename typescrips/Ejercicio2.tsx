import React from 'react'
import { Text, View } from 'react-native'

function sumaTotal(notas: number[]): number{
    let suma = 0;
    for( let i=0; i < notas.length; i++ ){
        suma = suma+notas[i];
    }
    return suma;
}

function promedioNotas(notas : number[]){
    let sumaTotal = 0
    for (const sumas  of notas){
        sumaTotal = sumaTotal + sumas
    }
    return (sumaTotal / notas.length).toFixed(2);
}
export const Ejercicio2 = () => {

    const notas : number[] = [8,7,9,6,10,8,7,9,5,8];
    const suma = sumaTotal(notas)
    const promedio = promedioNotas(notas);

    console.log("La suma total es: "+suma);
    console.log("El promedio de las notas es: "+promedio);

  return (
    <View>
      <Text>Revisar en los logs</Text>
    </View>
  )
}

