import { Button } from "@/components/retroui/Button";

function InteresesEquipo() {
  const intereses = ["React", "JavaScript", "APIs", "Diseño UX", "Node.js"];

  return intereses.map((interes, index) => {
    return (
      <Button className="m-2" key={index} variant="outline">
        {interes}
      </Button>
    );
  });
}
export default InteresesEquipo;
