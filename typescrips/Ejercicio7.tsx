import React from 'react'
import { Text, View } from 'react-native';
interface Dispositivo {
  nombre: string;
  marca: string;
  precio: number;
  disponible: boolean;
}
export const Ejercicio7 = () => {
    const dispositivos: Dispositivo[] = [
  { nombre: "Audífonos", marca: "Sony", precio: 50, disponible: true },
  { nombre: "Mouse", marca: "Logitech", precio: 25, disponible: false },
  { nombre: "Teclado", marca: "Redragon", precio: 45, disponible: true },
  { nombre: "Monitor", marca: "Samsung", precio: 200, disponible: true }
];
for (const dispositivo of dispositivos) {
  if (dispositivo.disponible) {
    console.log(`Nombre: ${dispositivo.nombre} - Precio: $${dispositivo.precio}`);
  }
}

  return (
    <View>
      <Text>Revisar los logs</Text>
    </View>
  )
}


