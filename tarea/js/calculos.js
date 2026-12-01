// Calcular el promedio usando rest
export const promedio = (...notas) => {
    const suma = notas.reduce((total, nota) => total + nota, 0);
    return suma / notas.length;
};

// Determinar si el estudiante aprobó
export const estado = (nota, minima = 13) => {
    return nota >= minima ? "Aprobado" : "Desaprobado";
};

// Crear el reporte del estudiante
export const reporte = ({ nombre, notas }) => {
    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

// Exportación por defecto
export default reporte;