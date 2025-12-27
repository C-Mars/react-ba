import React from "react";
import { Card } from "@/components/retroui/Card";
import ButtonEx from "./ButtonEx";

function Tarjeta({ titulo, descripcion, botonTexto }) {
  return (
    <Card className="m-2">
      <Card.Header>
        <Card.Title>{titulo}</Card.Title>
        <Card.Description>{descripcion}</Card.Description>
      </Card.Header>
      <Card.Content>
        <ButtonEx texto={botonTexto} />
      </Card.Content>
    </Card>
  );
}

export default Tarjeta;
