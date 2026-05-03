export type Category =
  | "fundamentals"
  | "data-structures"
  | "paradigms"
  | "web-apis"
  | "tools-devops"
  | "best-practices";

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: Category;
}

export const categoryConfig: Record<
  Category,
  { label: string; labelEs: string; color: string; bgColor: string; dotColor: string }
> = {
  fundamentals: {
    label: "Fundamentals",
    labelEs: "Fundamentos",
    color: "text-blue-400",
    bgColor: "bg-blue-500/20 border-blue-500/30",
    dotColor: "bg-blue-400",
  },
  "data-structures": {
    label: "Data Structures",
    labelEs: "Estructuras de Datos",
    color: "text-purple-400",
    bgColor: "bg-purple-500/20 border-purple-500/30",
    dotColor: "bg-purple-400",
  },
  paradigms: {
    label: "Paradigms",
    labelEs: "Paradigmas",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/20 border-yellow-500/30",
    dotColor: "bg-yellow-400",
  },
  "web-apis": {
    label: "Web & APIs",
    labelEs: "Web & APIs",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/20 border-emerald-500/30",
    dotColor: "bg-emerald-400",
  },
  "tools-devops": {
    label: "Tools & DevOps",
    labelEs: "Herramientas & DevOps",
    color: "text-rose-400",
    bgColor: "bg-rose-500/20 border-rose-500/30",
    dotColor: "bg-rose-400",
  },
  "best-practices": {
    label: "Best Practices",
    labelEs: "Buenas Prácticas",
    color: "text-slate-300",
    bgColor: "bg-slate-500/20 border-slate-500/30",
    dotColor: "bg-slate-300",
  },
};

export const glossaryTerms: GlossaryTerm[] = [
  // Fundamentals
  {
    term: "Variable",
    definition:
      "Espacio en memoria con nombre donde guardas un dato que puede cambiar.",
    category: "fundamentals",
  },
  {
    term: "Constant",
    definition:
      "Igual que una variable, pero su valor no puede cambiar una vez definido.",
    category: "fundamentals",
  },
  {
    term: "Function",
    definition:
      "Bloque de código reutilizable que realiza una tarea específica.",
    category: "fundamentals",
  },
  {
    term: "Parameter / Argument",
    definition:
      "Valores que le pasas a una función para que trabaje con ellos.",
    category: "fundamentals",
  },
  {
    term: "Return",
    definition: "Lo que una función te devuelve como resultado.",
    category: "fundamentals",
  },
  {
    term: "Loop",
    definition: "Estructura que repite un bloque de código múltiples veces.",
    category: "fundamentals",
  },
  {
    term: "Conditional",
    definition:
      "Estructura que ejecuta código solo si se cumple una condición (if/else).",
    category: "fundamentals",
  },
  {
    term: "Boolean",
    definition:
      "Tipo de dato que solo puede ser verdadero (true) o falso (false).",
    category: "fundamentals",
  },
  {
    term: "Null / Undefined",
    definition:
      "Ausencia de valor. null es intencional, undefined es accidental.",
    category: "fundamentals",
  },
  {
    term: "Bug",
    definition:
      "Error en el código que hace que el programa se comporte de forma incorrecta.",
    category: "fundamentals",
  },
  {
    term: "Debugging",
    definition: "Proceso de encontrar y corregir bugs en el código.",
    category: "fundamentals",
  },
  {
    term: "Syntax",
    definition: "Las reglas gramaticales del lenguaje de programación.",
    category: "fundamentals",
  },
  {
    term: "Runtime",
    definition: "El momento en que el programa está siendo ejecutado.",
    category: "fundamentals",
  },
  {
    term: "Compiler",
    definition:
      "Programa que traduce tu código a lenguaje máquina antes de ejecutarlo.",
    category: "fundamentals",
  },
  {
    term: "Interpreter",
    definition: "Traduce y ejecuta el código línea por línea en tiempo real.",
    category: "fundamentals",
  },

  // Data Structures
  {
    term: "Array",
    definition:
      "Lista ordenada de elementos del mismo tipo accesibles por su posición (índice).",
    category: "data-structures",
  },
  {
    term: "Object",
    definition:
      "Colección de propiedades (clave-valor) que representa una entidad del mundo real.",
    category: "data-structures",
  },
  {
    term: "Stack",
    definition:
      'Estructura tipo "pila de platos": el último en entrar es el primero en salir (LIFO).',
    category: "data-structures",
  },
  {
    term: "Queue",
    definition:
      'Estructura tipo "fila de banco": el primero en entrar es el primero en salir (FIFO).',
    category: "data-structures",
  },
  {
    term: "Key-Value",
    definition:
      "Par de datos donde una clave única identifica a su valor correspondiente.",
    category: "data-structures",
  },
  {
    term: "Index",
    definition:
      "Posición numérica de un elemento dentro de un array, empieza en 0.",
    category: "data-structures",
  },
  {
    term: "String",
    definition: 'Tipo de dato que representa texto. Ej: "Hola mundo".',
    category: "data-structures",
  },
  {
    term: "Integer / Float",
    definition: "Integer es número entero. Float es número con decimales.",
    category: "data-structures",
  },

  // Paradigms
  {
    term: "OOP (Object-Oriented Programming)",
    definition:
      "Paradigma que organiza el código en clases y objetos con propiedades y comportamientos.",
    category: "paradigms",
  },
  {
    term: "Class",
    definition:
      "Plantilla o molde para crear objetos. Define sus atributos y métodos.",
    category: "paradigms",
  },
  {
    term: "Instance",
    definition: "Un objeto concreto creado a partir de una clase.",
    category: "paradigms",
  },
  {
    term: "Inheritance",
    definition:
      "Una clase hija hereda propiedades y métodos de una clase padre.",
    category: "paradigms",
  },
  {
    term: "Encapsulation",
    definition:
      "Ocultar los detalles internos de un objeto y solo exponer lo necesario.",
    category: "paradigms",
  },
  {
    term: "Abstraction",
    definition:
      "Simplificar la complejidad mostrando solo lo esencial al usuario del código.",
    category: "paradigms",
  },
  {
    term: "Polymorphism",
    definition:
      "Un mismo método puede comportarse de forma diferente según el objeto que lo use.",
    category: "paradigms",
  },
  {
    term: "Functional Programming",
    definition:
      "Paradigma donde el código se construye con funciones puras que no modifican el estado externo.",
    category: "paradigms",
  },

  // Web & APIs
  {
    term: "API (Application Programming Interface)",
    definition:
      "Conjunto de reglas que permite que dos sistemas se comuniquen entre sí.",
    category: "web-apis",
  },
  {
    term: "REST",
    definition:
      "Estilo de arquitectura para APIs que usa HTTP y opera sobre recursos (URLs).",
    category: "web-apis",
  },
  {
    term: "Endpoint",
    definition:
      "URL específica de una API a la que haces una petición. Ej: /api/users.",
    category: "web-apis",
  },
  {
    term: "HTTP / HTTPS",
    definition:
      "Protocolo de comunicación web. HTTPS agrega cifrado de seguridad.",
    category: "web-apis",
  },
  {
    term: "Request / Response",
    definition:
      "Petición que envías a un servidor y la respuesta que recibes de vuelta.",
    category: "web-apis",
  },
  {
    term: "JSON",
    definition:
      "Formato de texto ligero para intercambiar datos entre sistemas. Fácil de leer.",
    category: "web-apis",
  },
  {
    term: "CRUD",
    definition:
      "Las 4 operaciones básicas de datos: Create, Read, Update, Delete.",
    category: "web-apis",
  },
  {
    term: "Authentication",
    definition: "Verificar que un usuario es quien dice ser. (Login)",
    category: "web-apis",
  },
  {
    term: "Authorization",
    definition:
      "Verificar qué acciones o recursos tiene permitido usar ese usuario.",
    category: "web-apis",
  },
  {
    term: "Token / JWT",
    definition:
      "Cadena cifrada que identifica a un usuario sin necesidad de guardar sesión en el servidor.",
    category: "web-apis",
  },
  {
    term: "Frontend",
    definition: "Todo lo que el usuario ve e interactúa en el navegador.",
    category: "web-apis",
  },
  {
    term: "Backend",
    definition:
      "La lógica, base de datos y servidor que el usuario no ve pero que hace funcionar todo.",
    category: "web-apis",
  },

  // Tools & DevOps
  {
    term: "Git",
    definition:
      "Sistema de control de versiones que rastrea los cambios en tu código a lo largo del tiempo.",
    category: "tools-devops",
  },
  {
    term: "Repository (Repo)",
    definition:
      "Carpeta del proyecto gestionada por Git, puede ser local o en la nube (GitHub).",
    category: "tools-devops",
  },
  {
    term: "Commit",
    definition:
      'Guardar una "foto" del estado actual de tu código con un mensaje descriptivo.',
    category: "tools-devops",
  },
  {
    term: "Branch",
    definition:
      "Versión paralela del proyecto donde puedes trabajar sin afectar el código principal.",
    category: "tools-devops",
  },
  {
    term: "Pull Request",
    definition:
      "Solicitud para fusionar los cambios de tu branch al branch principal, con revisión.",
    category: "tools-devops",
  },
  {
    term: "Deploy",
    definition:
      "Proceso de publicar tu aplicación para que otros puedan accederla en internet.",
    category: "tools-devops",
  },
  {
    term: "Framework",
    definition:
      "Estructura base con herramientas y reglas preconstruidas para desarrollar más rápido.",
    category: "tools-devops",
  },
  {
    term: "Library",
    definition:
      "Conjunto de funciones reutilizables que puedes integrar a tu proyecto.",
    category: "tools-devops",
  },
  {
    term: "Dependency",
    definition:
      "Librería o paquete externo que tu proyecto necesita para funcionar.",
    category: "tools-devops",
  },
  {
    term: "CI/CD",
    definition:
      "Automatización de pruebas y despliegue continuo cada vez que haces un cambio en el código.",
    category: "tools-devops",
  },

  // Best Practices
  {
    term: "Refactoring",
    definition:
      "Mejorar la estructura interna del código sin cambiar lo que hace externamente.",
    category: "best-practices",
  },
  {
    term: "DRY (Don't Repeat Yourself)",
    definition:
      "Principio que dice que no debes repetir la misma lógica en múltiples lugares.",
    category: "best-practices",
  },
  {
    term: "Clean Code",
    definition:
      "Código legible, simple y bien organizado que cualquier desarrollador puede entender.",
    category: "best-practices",
  },
  {
    term: "Version Control",
    definition:
      "Sistema que registra los cambios históricos de un proyecto para poder revertirlos.",
    category: "best-practices",
  },
  {
    term: "Open Source",
    definition:
      "Software cuyo código fuente es público y puede ser usado, modificado y distribuido.",
    category: "best-practices",
  },
];
