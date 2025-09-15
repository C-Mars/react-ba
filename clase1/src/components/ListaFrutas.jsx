import { Card } from "@/components/retroui/Card";

export default function ListaFrutas({ titulo }) {
  const listaFrutas = ["Manzana", "Limon", "Banana", "Durazno", "Frutilla"];

  return (
    <Card>
      <Card.Header>
        <Card.Title>{titulo}</Card.Title>
        <Card.Description>
          <ul>
            {listaFrutas.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
        </Card.Description>
      </Card.Header>
    </Card>
  );
}
