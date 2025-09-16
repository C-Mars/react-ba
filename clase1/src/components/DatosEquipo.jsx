import EquipoTalentoLab from "./EquipoTalentoLab";

function DatosEquipo() {
  const equipo = [
    {
      nombre: "Silvia",
      rol: "Product Owner",
      imagen: "src/assets/equipo/01.jpg",
    },
    {
      nombre: "Luis",
      rol: "Diseñador UX/UI",
      imagen: "src/assets/equipo/02.jpg",
    },
    {
      nombre: "Matías",
      rol: "Desarrollador",
      imagen: "src/assets/equipo/04.jpg",
    },
    {
      nombre: "Sabrina",
      rol: "Desarrolladora",
      imagen: "src/assets/equipo/03.jpg",
    },
  ];
  return equipo.map((miembro, index) => {
    return <EquipoTalentoLab key={index} datos={miembro} />;
  });
}
export default DatosEquipo;
