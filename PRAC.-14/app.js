/*
Ejercicio 1
Comprueba si una edad almacenada en una variable es mayor de edad, es decir, que su valor sea
mayor de 20. Si es asi, imprime el texto Soy mayor de edad. En caso contrario, imprime el
texto Soy menor de edad.

let edad = Number(prompt("Digite su edad: "));
    if (edad > 20)
        {
        console.log("Soy mayor de edad");
        }
    else
        {
        console.log("Soy menor de edad");
        }
*/

/*
Ejercicio 2
Dada una nota almacenada en una variable, imprime su equivalente:
• Mayor o igual a 0, pero menor que 5, REPROBADO.
• Mayor o igual a 5, pero menor que 6, ACEPTABLE.
• Mayor o igual a 6, pero menor que 7, REGULAR.
• Mayor o igual a 7, pero menor que 9, MUY BUENO.
• Mayor o igual a 9, pero menor o igual a 10, EXCELENTE.
En cualquier otro caso, imprimir el texto: NOTA INCORRECTA.

let calificacion = Number(prompt("Digite la nota: "));
if (calificacion >= 0 && calificacion < 5)
    {
        console.log("REPROBADO");
    }
    else if (calificacion >= 5 && calificacion < 6)
    {
        console.log("ACEPTABLE");
    }
    else if (calificacion >= 6 && calificacion < 7)
    {
        console.log("REGULAR");
    }
    else if (calificacion >= 7 && calificacion < 9)
    {
        console.log("MUY BUENO");
    }
    else if (calificacion >= 9 && calificacion <= 10)
    {
        console.log("EXCELENTE");
    }
    else
    {
        console.log("NOTA INCORRECTA");
    }
*/

/*
Ejercicio 3
Existen dos variables, una con un nombre y otra con un apellido. Primero se ha de comprobar el
nombre, si es igual a Mario, se comprueba el apellido, si es igual a Perez, se imprime por
pantalla el texto Datos correctos. En caso de que el nombre sea Mario,
pero el apellido no sea Perez, se imprime por pantalla el texto Apellido erroneo. En
caso que el nombre no sea Mario, se imprime por pantalla el texto Persona desconocida.

let usuario = prompt("Digite el nombre: ");
let apellidoUsuario = prompt("Digite el apellido: ");
if (usuario == "Mario" && apellidoUsuario == "Perez")
    {
        console.log("Datos correctos");
    }
    else if (usuario == "Mario" && apellidoUsuario != "Perez")
    {
        console.log("Apellido erroneo");
    }
    else
    {
        console.log("Persona desconocida");
    }
*/