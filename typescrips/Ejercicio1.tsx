import React from 'react'
import { Text, View } from 'react-native'
 function descuento(precio : number, porcentaje: number  ): number{
        const porciento = precio*(porcentaje / 100);
        const resultado = precio - porciento;
        console.log("Precio Original: $", precio.toFixed(2)+" - Precio final: $", resultado.toFixed(2) );
        return resultado;
        
    }
export const Ejercico1 = () => {
    const precio: number = 100;
    
    descuento(precio, 5);
    descuento(precio, 10);
    descuento(precio, 25);

  return (
    <View>
      <Text>{descuento(precio, 5)}</Text>
    </View>
  )
}

