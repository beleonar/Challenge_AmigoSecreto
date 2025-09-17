# Challenge_AmigoSecreto
Amigo secreto. Aplicación web donde el usuario ingresa nombres de amigos en una lista mediante un campo de texto y un botón “Adicionar”. Los nombres se muestran en pantalla y, al finalizar, un botón “Sortear Amigo” elige aleatoriamente a uno, revelando quién es el “amigo secreto”.
Este proyecto es una aplicación web sencilla e interactiva que permite a un grupo de amigos jugar al **Amigo Secreto**.  
Fue desarrollado en **HTML**, **CSS** y **JavaScript**, reforzando conceptos de programación básica, lógica y manipulación del DOM.

---

## 📂 Archivos principales del proyecto

### 1. `index.html`
- Define la **estructura del proyecto**.
- Incluye:
  - Un campo de texto para escribir los nombres.
  - Un botón **“Añadir”** para agregarlos a la lista.
  - Una lista visible donde aparecen los amigos ingresados.
  - Un botón **“Sortear amigo”** que selecciona aleatoriamente al amigo secreto.
- Se enlaza con el archivo de estilos `style.css` y el script de lógica `app.js`.

### 2. `style.css`
- Aplica los **estilos visuales** a la aplicación.
- Uso de **variables CSS** para colores y tipografías.
- Diseño responsivo y moderno:
  - Fondo principal con color llamativo.
  - Caja blanca con bordes redondeados para la sección de entrada.
  - Botones estilizados con `hover`.
  - Tipografías importadas desde Google Fonts.

### 3. `app.js`
Contiene toda la **lógica del juego** en JavaScript:

#### ✨ Funcionalidades:
- **Agregar un amigo**  
  - Se obtiene el nombre desde el campo de entrada.  
  - Se valida que no esté vacío.  
  - Se añade a un **array `listaAmigos`**.  
  - Se actualiza dinámicamente la lista en pantalla.  

- **Mostrar la lista de amigos**  
  - Recorre el array y genera elementos `<li>` en el HTML.  
  - Ejemplo: si la lista tiene `["Ana", "Luis"]`, se mostrará:
    ```html
    <li>Ana</li>
    <li>Luis</li>
    ```

- **Sortear al amigo secreto**  
  - Se valida que haya al menos un nombre en la lista.  
  - Se genera un índice aleatorio con:
    ```js
    Math.floor(Math.random() * listaAmigos.length);
    ```
  - Se selecciona y muestra un nombre como **amigo secreto**.  

---

## 💡 Conceptos reforzados

- **HTML + DOM**  
  - Uso de `getElementById`, `querySelector`, `innerHTML` y `createElement`.  
- **Validaciones básicas**  
  - Evitar campos vacíos.  
- **Arreglos en JavaScript**  
  - Uso de `push` para agregar elementos.  
  - Uso de `.length` para conocer el tamaño.  
- **Aleatoriedad**  
  - Generación de un número aleatorio dentro del rango de la lista.  
- **Buenas prácticas**  
  - Agrupación de variables.  
  - Uso de funciones pequeñas y claras (`agregarAmigo`, `mostrarLista`, `sortearAmigo`).  

---

## 🚀 Cómo usar el proyecto

1. Clona este repositorio o descarga los archivos.
2. Abre el archivo `index.html` en tu navegador.
3. Escribe nombres de tus amigos y presiona **Añadir**.
4. Cuando tengas la lista completa, presiona **Sortear amigo**.
5. 🎉 Disfruta el resultado: el sistema mostrará el **amigo secreto** elegido al azar.

---

## 📸 Vista previa

💻 **Interfaz inicial:**
- Título: *Juego del Amigo Secreto*.
- Campo para escribir nombres.
- Botón para añadir amigos.
<img width="1902" height="818" alt="image" src="https://github.com/user-attachments/assets/608706fb-586e-4362-8d9b-8eb4dbc98f78" />

🎲 **Después de añadir y sortear:**
- Se muestra la lista de participantes.
- Se revela el **amigo secreto** en color destacado.

---

## 🏆 Conclusión

Este proyecto refuerza los fundamentos de **JavaScript, DOM y arrays**, aplicados a un caso práctico y divertido:  
un **juego clásico de Amigo Secreto** que todos pueden usar y modificar.  

Es un excelente ejemplo de cómo con HTML, CSS y JS se puede crear una aplicación completa, funcional y visualmente atractiva. 
