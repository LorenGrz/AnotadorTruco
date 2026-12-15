// Argentine truco as most tables play it. The ASART rulebook is not published online and
// sources disagree on a few values: those carry a `note`.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "note"; text: string };

export type Section = { id: string; title: string; blocks: Block[] };

export const RULES: Section[] = [
  {
    id: "basico",
    title: "Básico",
    blocks: [
      {
        kind: "p",
        text: "Se juega con la baraja española de 40 cartas (sin 8, 9 ni comodines), de a 2, 4 o 6 jugadores en dos equipos. Cada jugador recibe 3 cartas.",
      },
      {
        kind: "list",
        items: [
          "Reparte uno y el de su derecha es mano: juega primero y gana los empates.",
          "Cada mano tiene hasta tres vueltas. Gana la mano el equipo que gana dos.",
          "Si nadie canta truco, la mano vale 1 punto.",
          "El partido es a 30, partido en 15 malas y 15 buenas, o a 15.",
          "Irse al mazo es abandonar la mano: el rival se anota lo que esté en juego.",
        ],
      },
      {
        kind: "p",
        text: "Si una vuelta queda empatada (parda): si es la primera, gana la mano quien gane la segunda; si es la segunda o la tercera, gana quien ganó la primera. Si las tres son pardas, gana el mano.",
      },
      {
        kind: "note",
        text: "En muchas mesas, irse al mazo en la primera vuelta sin que se haya cantado envido le da al rival 1 punto más por el envido.",
      },
    ],
  },
  {
    id: "cartas",
    title: "Cartas",
    blocks: [
      { kind: "p", text: "De la más alta a la más baja:" },
      {
        kind: "list",
        ordered: true,
        items: [
          "1 de espada (ancho de espada)",
          "1 de basto (ancho de basto)",
          "7 de espada",
          "7 de oro",
          "Los 3",
          "Los 2",
          "1 de copa y 1 de oro (anchos falsos)",
          "Los 12",
          "Los 11",
          "Los 10",
          "7 de copa y 7 de basto (sietes falsos)",
          "Los 6",
          "Los 5",
          "Los 4",
        ],
      },
      {
        kind: "p",
        text: "Las cartas del mismo escalón empatan entre sí y la vuelta queda parda.",
      },
    ],
  },
  {
    id: "envido",
    title: "Envido",
    blocks: [
      {
        kind: "p",
        text: "Se canta en la primera vuelta, antes de jugar tu carta. Si te cantan truco primero, podés responder «el envido está primero».",
      },
      {
        kind: "list",
        items: [
          "Dos cartas del mismo palo: 20 más la suma de las dos. Los 10, 11 y 12 valen 0. El máximo es 33 (7 y 6 del mismo palo).",
          "Sin dos del mismo palo: vale la carta más alta, del 1 al 7.",
          "Primero dice sus tantos el mano. Quien pierde puede decir «son buenas» sin mostrar.",
          "Si empatan, gana el mano. Los tantos del que gana se muestran al terminar la mano.",
        ],
      },
      {
        kind: "table",
        head: ["Canto", "Querido", "No querido"],
        rows: [
          ["Envido", "2", "1"],
          ["Real envido", "3", "1"],
          ["Envido + envido", "4", "2"],
          ["Envido + real envido", "5", "2"],
          ["Real envido + real envido", "6", "3"],
          ["Envido + envido + real envido", "7", "4"],
          [
            "Falta envido",
            "Lo que le falta al que va ganando",
            "Lo acumulado, o 1",
          ],
        ],
      },
      {
        kind: "note",
        text: "No querido se anota lo que valía lo ya aceptado antes del último canto. Hay mesas que cobran 3 por envido + envido no querido.",
      },
      {
        kind: "note",
        text: "Falta envido a 30: muchas mesas juegan que, si los dos equipos están en malas, la falta gana el partido entero.",
      },
    ],
  },
  {
    id: "truco",
    title: "Truco",
    blocks: [
      {
        kind: "p",
        text: "Se canta en tu turno, en cualquier vuelta. El rival puede querer, no querer o subir la apuesta.",
      },
      {
        kind: "table",
        head: ["Canto", "Querido", "No querido"],
        rows: [
          ["Truco", "2", "1"],
          ["Retruco", "3", "2"],
          ["Vale cuatro", "4", "3"],
        ],
      },
      {
        kind: "list",
        items: [
          "Solo sube el equipo que aceptó el último canto («quiero retruco»).",
          "Después de aceptar, ese equipo puede subir más adelante, en su turno.",
          "Quien no quiere pierde la mano y el rival se anota lo que valía antes del canto.",
        ],
      },
    ],
  },
  {
    id: "flor",
    title: "Flor",
    blocks: [
      {
        kind: "p",
        text: "Se juega solo si la mesa lo acuerda antes de empezar. Hay flor cuando tenés las tres cartas del mismo palo.",
      },
      {
        kind: "list",
        items: [
          "Es obligatorio cantarla antes de jugar tu primera carta; si no, se pierde.",
          "Cantar flor anula el envido.",
          "Los tantos se cuentan como el envido con las tres cartas: 20 más la suma.",
        ],
      },
      {
        kind: "table",
        head: ["Canto", "Gana", "Si se achica"],
        rows: [
          ["Flor", "3", "—"],
          ["Contraflor", "6", "4 (con flor me achico)"],
          ["Contraflor al resto", "Lo que falta para ganar", "Lo acumulado"],
        ],
      },
      {
        kind: "note",
        text: "Los valores de la contraflor cambian mucho entre mesas: acordalos antes de empezar.",
      },
    ],
  },
  {
    id: "puntos",
    title: "Puntos",
    blocks: [
      { kind: "p", text: "Todo lo que se anota, en un lugar:" },
      {
        kind: "table",
        head: ["Jugada", "Querido", "No querido"],
        rows: [
          ["Mano sin cantos", "1", "—"],
          ["Envido", "2", "1"],
          ["Real envido", "3", "1"],
          ["Envido + envido", "4", "2"],
          ["Envido + real envido", "5", "2"],
          ["Envido + envido + real envido", "7", "4"],
          ["Falta envido", "Lo que falta para ganar", "Lo acumulado, o 1"],
          ["Truco", "2", "1"],
          ["Retruco", "3", "2"],
          ["Vale cuatro", "4", "3"],
          ["Flor", "3", "—"],
          ["Contraflor", "6", "4"],
        ],
      },
    ],
  },
  {
    id: "senas",
    title: "Señas",
    blocks: [
      {
        kind: "p",
        text: "Entre compañeros vale hacerse señas sin que las vea el rival. Las más usadas:",
      },
      {
        kind: "table",
        head: ["Carta", "Seña"],
        rows: [
          ["Ancho de espada", "Levantar las cejas"],
          ["Ancho de basto", "Guiñar un ojo"],
          ["7 de espada", "Torcer la boca a la derecha"],
          ["7 de oro", "Torcer la boca a la izquierda"],
          ["Un 3", "Morderse el labio de abajo"],
          ["Un 2", "Fruncir los labios, como un beso"],
          ["Flor", "Inflar los cachetes"],
          ["Nada", "Cerrar los ojos"],
        ],
      },
      {
        kind: "note",
        text: "Son convenciones, no reglas: cada mesa tiene sus señas. Confirmalas con tu compañero.",
      },
    ],
  },
];
