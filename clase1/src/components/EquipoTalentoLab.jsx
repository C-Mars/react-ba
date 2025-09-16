import { Card } from "@/components/retroui/Card";
import { Avatar } from "@/components/retroui/Avatar";

function EquipoTalentoLab({ datos }) {
  const { nombre, rol, imagen } = datos;
  return (
    <div className="flex flex-col">
      <Card className="m-2">
        <Card.Header>
          <Card.Title>{nombre}</Card.Title>
          <Card.Description>
            <Avatar className="h-20 w-20">
              <Avatar.Image
                src={imagen}
                alt="Imagen de la persona que integra el equipo"
              />
              <Avatar.Fallback></Avatar.Fallback>
            </Avatar>
            rol:{rol}
          </Card.Description>
        </Card.Header>
      </Card>
    </div>
  );
}
export default EquipoTalentoLab;
