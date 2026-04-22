import React from 'react'
import { Text, View } from 'react-native';


function convertirPrecios(precios: number[], tasaCambio: number):number[]{
    return precios.map(precio=> parseFloat((precio * tasaCambio).toFixed(2)));
}
export const Ejercicio3 = () => {
    const precios : number[] = [10, 25, 40, 15, 60, 30, 5, 80, 20, 50]
    const tasa = 0.93;
    const preciosConvertidos = convertirPrecios(precios, tasa)

    console.log("Precio Originales: ", precios);
    console.log("Precios Convertidos: ", preciosConvertidos);
  return (
    <View>
      <Text>Revisar en los logssss</Text>
    </View>
  )
}
