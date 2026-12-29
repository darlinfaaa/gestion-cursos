import { Component } from '@angular/core'; // Importamos Component, para poder crear el componente.
import { Curso, TarjetaCurso } from '../tarjeta-curso/tarjeta-curso'; // Traemos la tarjeta y la forma de un curso.
import { FormularioCurso } from '../formulario-curso/formulario-curso'; // Traemos el formulario.

@Component({ // Configuramos el componente.
  selector: 'app-lista-cursos', // Nombre de la etiqueta para usar la lista.
  imports: [TarjetaCurso, FormularioCurso], // Permitimos usar la tarjeta y el formulario.
  templateUrl: './lista-cursos.html', // Archivo HTML de la lista.
  styleUrl: './lista-cursos.css', // Archivo de estilos de la lista.
})
export class ListaCursos { // Creamos la clase de la lista de cursos.
  cursos: Curso[] = [ // Creamos un arreglo con los seis cursos.
    { id: 1, nombre: 'Programación', docente: 'Ana Pérez', cupos: 5, icono: '💻' }, // Primer curso.
    { id: 2, nombre: 'Bases de Datos', docente: 'Luis Gómez', cupos: 3, icono: '🗄️' }, // Segundo curso.
    { id: 3, nombre: 'Estadística', docente: 'María Torres', cupos: 0, icono: '📊' }, // Tercer curso, sin cupos.
    { id: 4, nombre: 'Inteligencia Artificial', docente: 'Carlos Ruiz', cupos: 2, icono: '🤖' }, // Cuarto curso.
    { id: 5, nombre: 'Física', docente: 'Sofía Vega', cupos: 4, icono: '⚛️' }, // Quinto curso.
    { id: 6, nombre: 'Redes', docente: 'Jorge León', cupos: 1, icono: '🌐' }, // Sexto curso.
  ]; // Cerramos el arreglo.

  agregarCurso(nuevo: Omit<Curso, 'id'>) { // Recibimos el curso que envía el formulario.
    const id = Math.max(0, ...this.cursos.map((curso) => curso.id)) + 1; // Calculamos un id nuevo.
    this.cursos = [...this.cursos, { id, ...nuevo }]; // Agregamos el curso al arreglo.
  }

  eliminarCurso(id: number) { // Recibimos el id que envía la tarjeta.
    this.cursos = this.cursos.filter((curso) => curso.id !== id); // Dejamos todos menos ese curso.
  }
}
