import AlertEj from "./components/AlertEj";
import ButtonEx from "./components/ButtonEx";
import DatosEquipo from "./components/DatosEquipo";
import Footer from "./components/Footer";
import Header from "./components/Header";
import InteresesEquipo from "./components/InteresesEquipo";
import ListaFrutas from "./components/ListaFrutas";
import Tarjeta from "./components/Tarjeta";
import "./styles/styles.css";

function App() {
  return (
    <>
      <Header />
      <div className="flex items-center justify-center">
        <DatosEquipo titulo="Miembros del Equipo" />
        <InteresesEquipo />
        <Tarjeta
          titulo="Plataforma de Gestión"
          descripcion="Una herramienta para optimizar la gestión de equipos."
          botonTexto="Explorar proyecto"
        />
        <ListaFrutas titulo="ListadeFrutas" />
        {/*Ejercicio - Clase 2*/}
        <Tarjeta
          titulo="Oferta especial"
          descripcion="20% de descuento en todos los productos"
          botonTexto="Ver más"
        />
        {/*Ejercicio - Clase 1*/}
        <ButtonEx texto="Aceptar" />
        {/* <ButtonEx texto= "Cancelar"/> */}
      </div>
      <Footer ref="&copy; 2025 - Mi Aplicación React" />
    </>
  );
}

export default App;
