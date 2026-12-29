import { Component, EventEmitter, Input, Output } from '@angular/core'; // Importamos lo necesario para recibir datos y enviar eventos.

export interface Curso { // Definimos los datos que debe tener un curso.
  id: number; // Número que identifica al curso.
  nombre: string; // Nombre del curso.
  docente: string; // Nombre del docente.
  cupos: number; // Cantidad de cupos.
  icono: string; // Ícono del curso.
}

@Component({ // Configuramos el componente.
  selector: 'app-tarjeta-curso', // Nombre de la etiqueta para usar la tarjeta.
  imports: [], // No necesitamos otros componentes.
  templateUrl: './tarjeta-curso.html', // Archivo HTML de la tarjeta.
  styleUrl: './tarjeta-curso.css', // Archivo de estilos de la tarjeta.
})
export class TarjetaCurso { // Creamos la clase de la tarjeta.
  @Input({ required: true }) curso!: Curso; // Recibimos el curso que nos envía la lista.
  @Output() eliminar = new EventEmitter<number>(); // Evento para avisar al padre qué curso eliminar.

  eliminarCurso() { // Creamos la función del botón Eliminar.
    this.eliminar.emit(this.curso.id); // Enviamos el id del curso al padre.
  }

  inscribirse() { // Creamos la función para inscribirse en el curso.
    if (this.curso.cupos > 0) { // Comprobamos que todavía haya cupos.
      this.curso.cupos--; // Restamos un cupo.
    }
  }
}
