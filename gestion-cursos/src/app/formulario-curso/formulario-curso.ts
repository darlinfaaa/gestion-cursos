import { Component, EventEmitter, Output } from '@angular/core'; // Importamos lo necesario para crear el componente y enviar eventos.
import { FormsModule } from '@angular/forms'; // Importamos FormsModule, para poder usar ngModel.
import { Curso } from '../tarjeta-curso/tarjeta-curso'; // Traemos la forma que tiene un curso.

@Component({ // Configuramos el componente.
  selector: 'app-formulario-curso', // Nombre de la etiqueta para usar el formulario.
  imports: [FormsModule], // Permitimos usar ngModel en el HTML.
  templateUrl: './formulario-curso.html', // Archivo HTML del formulario.
  styleUrl: './formulario-curso.css', // Archivo de estilos del formulario.
})
export class FormularioCurso { // Creamos la clase del formulario.
  @Output() cursoGuardado = new EventEmitter<Omit<Curso, 'id'>>(); // Evento para enviar el curso nuevo al padre.

  nombre = ''; // Guardamos el nombre que escribe el usuario.
  docente = ''; // Guardamos el docente que escribe el usuario.
  cupos: number | null = null; // Guardamos los cupos, al inicio está vacío.

  esValido(): boolean { // Creamos una función que revisa los datos.
    return ( // Devolvemos true solo si todo está correcto.
      this.nombre.trim() !== '' && // El nombre no puede estar vacío.
      this.docente.trim() !== '' && // El docente no puede estar vacío.
      this.cupos !== null && // Los cupos no pueden estar vacíos.
      Number.isInteger(this.cupos) && // Los cupos deben ser un número entero.
      this.cupos >= 1 // Debe haber al menos un cupo.
    );
  }

  guardar() { // Creamos la función para guardar el curso.
    if (!this.esValido()) { // Si falta un dato, no guardamos.
      return; // Salimos de la función.
    }

    this.cursoGuardado.emit({ // Enviamos el curso al padre.
      nombre: this.nombre.trim(), // Nombre sin espacios sobrantes.
      docente: this.docente.trim(), // Docente sin espacios sobrantes.
      cupos: this.cupos!, // Cantidad de cupos.
      icono: '📘', // Ícono para los cursos nuevos.
    });

    this.nombre = ''; // Limpiamos el nombre.
    this.docente = ''; // Limpiamos el docente.
    this.cupos = null; // Limpiamos los cupos.
  }
}
