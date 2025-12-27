import { Card } from "@/components/retroui/Card";

export default function ListaFrutas({ titulo }) {
  const listaFrutas = ["Manzana", "Limon", "Banana", "Durazno", "Frutilla"];

  return (
    <Card className="m-2">
      <Card.Header>
        <Card.Title>{titulo}</Card.Title>

        <ul>
          {listaFrutas.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      </Card.Header>
    </Card>
  );
}
