// Botón A: el niño dice "es correcto"
input.onButtonPressed(Button.A, function () {
    if (combinacionMostrada) {
        if (vertienteActual == "Cantabrica") {
            esCorrecto = rioActual == "EO" || rioActual == "Navia" || rioActual == "Nalon" || rioActual == "Nervion" || rioActual == "Bidasoa"
        } else if (vertienteActual == "Atlantica") {
            esCorrecto = rioActual == "Miño" || rioActual == "Duero" || rioActual == "Tajo" || rioActual == "Guadiana" || rioActual == "Guadalquivir"
        } else if (vertienteActual == "Mediterranea") {
            esCorrecto = rioActual == "Segura" || rioActual == "Jucar" || rioActual == "Turia" || rioActual == "Ebro" || rioActual == "Llobregat" || rioActual == "Ter"
        }
        if (esCorrecto) {
            // ✅ Acertó
            basic.showIcon(IconNames.Yes)
        } else {
            // ❌ Falló
            basic.showIcon(IconNames.No)
        }
        combinacionMostrada = false
    }
})
// Al agitar: nueva combinación
input.onGesture(Gesture.Shake, function () {
    rioActual = todosLosRios[Math.randomRange(0, todosLosRios.length - 1)]
    vertienteActual = vertientes[Math.randomRange(0, vertientes.length - 1)]
    basic.showString("" + rioActual + " - " + vertienteActual)
    combinacionMostrada = true
})
// Botón B: el niño dice "es incorrecto"
input.onButtonPressed(Button.B, function () {
    if (combinacionMostrada) {
        if (vertienteActual == "Cantabrica") {
            esCorrecto2 = rioActual == "EO" || rioActual == "Navia" || rioActual == "Nalon" || rioActual == "Nervion" || rioActual == "Bidasoa"
        } else if (vertienteActual == "Atlantica") {
            esCorrecto2 = rioActual == "Miño" || rioActual == "Duero" || rioActual == "Tajo" || rioActual == "Guadiana" || rioActual == "Guadalquivir"
        } else if (vertienteActual == "Mediterranea") {
            esCorrecto2 = rioActual == "Segura" || rioActual == "Jucar" || rioActual == "Turia" || rioActual == "Ebro" || rioActual == "Llobregat" || rioActual == "Ter"
        }
        if (!(esCorrecto2)) {
            // ✅ Acertó (porque dijo que era falso y era falso)
            basic.showIcon(IconNames.Yes)
        } else {
            // ❌ Falló
            basic.showIcon(IconNames.No)
        }
        combinacionMostrada = false
    }
})
let esCorrecto2 = false
let esCorrecto = false
let combinacionMostrada = false
let vertienteActual = ""
let rioActual = ""
let vertientes: string[] = []
// Listas de ríos por vertiente
let riosCantabrica = [
"EO",
"Navia",
"Nalon",
"Nervion",
"Bidasoa"
]
let riosAtlantica = [
"Miño",
"Duero",
"Tajo",
"Guadiana",
"Guadalquivir"
]
let riosMediterranea = [
"Segura",
"Jucar",
"Turia",
"Ebro",
"Llobregat",
"Ter"
]
// Todas las vertientes
vertientes = ["Cantabrica", "Atlantica", "Mediterranea"]
let todosLosRios = riosCantabrica.concat(riosAtlantica).concat(riosMediterranea);
// Al iniciar: mostrar primera combinación
rioActual = todosLosRios[Math.randomRange(0, todosLosRios.length - 1)]
vertienteActual = vertientes[Math.randomRange(0, vertientes.length - 1)]
basic.showString("" + rioActual + " - " + vertienteActual)
combinacionMostrada = true
