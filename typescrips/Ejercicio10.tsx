import React from 'react'
import { Text, View } from 'react-native';
interface Producto {
  nombre: string;
  precio: number;
}

function ordenarAscendente(productos: Producto[]): Producto[] {
  return [...productos].sort((a, b) => a.precio - b.precio);
}

function ordenarDescendente(productos: Producto[]): Producto[] {
  return [...productos].sort((a, b) => b.precio - a.precio);
}
export const Ejercicio10 = () => {
    const productos: Producto[] = [
  { nombre: "Audífonos", precio: 45 },
  { nombre: "Laptop", precio: 1200 },
  { nombre: "Mouse", precio: 25 },
  { nombre: "Monitor", precio: 350 },
  { nombre: "Teclado", precio: 60 },
  { nombre: "Cargador", precio: 15 }
];

const asc = ordenarAscendente(productos);
const desc = ordenarDescendente(productos);

console.log("Orden Ascendente:");
asc.forEach(p => {
  console.log(`${p.nombre} - $${p.precio}`);
});

console.log("\nOrden Descendente:");
desc.forEach(p => {
  console.log(`${p.nombre} - $${p.precio}`);
});

  return (
    <View>
      <Text>Revisar los logs</Text>
    </View>
  )
}


