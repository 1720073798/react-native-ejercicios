import React from 'react'
import { Text, View } from 'react-native';

function filtradoPrecios(precios: number[], precioMax : number): number[]{
    
    return precios.filter(precio => precio < precioMax);
}
export const Ejercicio5 = () => {
    const precio : number[]=[5,120,35,200,18,75,9,140,55,300]
    const precioMaximo = 100;
    const preciosFiltardos = filtradoPrecios(precio, precioMaximo);

    console.log("Cantidad de productos dentro del rango: $"+ preciosFiltardos.length);
    console.log("Precio dentro del rango: "+ preciosFiltardos)
    
  return (
    <View>
      <Text>Revisar los logs</Text>
    </View>
  )
}


