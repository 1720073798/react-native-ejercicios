import React from 'react'
import { Text, View } from 'react-native';
function describirProducto(
  nombre: string,
  precio?: number,
  categoria?: string
): string {

  let mensaje = `Producto: ${nombre}`;

  if (precio !== undefined) {
    mensaje += ` — Precio: $${precio.toFixed(2)}`;
  }

  if (categoria !== undefined) {
    mensaje += ` — Categoría: ${categoria}`;
  }

  return mensaje;
}

export const Ejercicios8 = () => {
    console.log(describirProducto("Audífonos"));

    console.log(describirProducto("Audífonos", 45));

    console.log(describirProducto("Audífonos", 45, "Electrónico"));
  return (
    <View>
      <Text>Revisar los logs</Text>
    </View>
  )
}


