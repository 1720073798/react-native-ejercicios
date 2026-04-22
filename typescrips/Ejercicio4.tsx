import React from 'react'
import { Text, View } from 'react-native';

function calcularPromedio(estudiantes: {calificacion: number}[]): number{
    const suma = estudiantes.reduce((acum, est)=> acum +est.calificacion, 0);
    const promedio = suma / estudiantes.length;
    return parseFloat(promedio.toFixed(2));
}
export const Ejercicio4 = () => {
    const estudiantes : {nombre: string; edad : number; calificacion : number}[]=[
        {nombre: "Carlos", edad: 20, calificacion:9},
        {nombre: "Maria", edad: 19, calificacion:7},
        {nombre: "Luis", edad: 21, calificacion:8},
        {nombre: "Ana", edad: 18, calificacion:10},
        {nombre: "Pedro", edad: 22, calificacion:6},

    ]
    const promedio = calcularPromedio(estudiantes);
    console.log("Promedio del grupo: "+ promedio);
    if(promedio >=7){
        console.log("El grupo aprobó")
    } else {
        console.log("El grupo necesita refuerzo")
    }
  return (
    <View>
      <Text>Revisar los logsss</Text>
    </View>
  )
}


