import AlertEj from "./components/AlertEj";
import ButtonEx from "./components/ButtonEx";
import ListaFrutas from "./components/ListaFrutas";
import Tarjeta from "./components/Tarjeta";
import "./styles/styles.css";

function App() {
  return (
    <>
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
    </>
  );
}

export default App;
