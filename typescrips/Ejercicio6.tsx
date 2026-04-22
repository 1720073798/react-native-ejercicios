import React from 'react'
import { Text, View } from 'react-native';

function buscarProducto(catalogo: string[], producto: string): string {
  for (const item of catalogo) {
    if (item.toLowerCase() === producto.toLowerCase()) {
      return `El producto "${producto}" SÍ existe en el catálogo`;
    }
  }
  return `El producto "${producto}" NO existe en el catálogo`;
}
export const Ejercicio6 = () => {
    const catalogo = ["Audífonos", "Cargador", "Funda", "Teclado", "Mouse", "Monitor"];

    console.log(buscarProducto(catalogo, "Mouse"));    
    console.log(buscarProducto(catalogo, "Laptop"));   
  return (
    <View>
        <Text>Revisar los Logs</Text>
    </View>
  )
}
