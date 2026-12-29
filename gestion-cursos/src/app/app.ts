import { Component } from '@angular/core'; // Importamos Component, para poder crear componentes.
import { ListaCursos } from './lista-cursos/lista-cursos'; // Traemos el componente de la lista de cursos.

@Component({ // Configuramos el componente principal.
  selector: 'app-root', // Nombre de la etiqueta que usa index.html.
  imports: [ListaCursos], // Permitimos usar la lista de cursos dentro de este componente.
  templateUrl: './app.html', // Archivo HTML de este componente.
  styleUrl: './app.css', // Archivo de estilos de este componente.
})
export class App {} // Creamos la clase principal de la aplicación.
