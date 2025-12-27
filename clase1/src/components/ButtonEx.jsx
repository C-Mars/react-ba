import { Button } from "@/components/retroui/Button";
import AlertEj from "./AlertEj";

const ButtonEx = ({ texto }) => {
  // AlertEj()
  const aletEj = () => {
    if (texto === "Explorar proyecto") {
      console.log(texto);
    } else {
      alert("Salió");
    }
  };
  return (
    <Button className="m-2" onClick={aletEj}>
      {texto}
    </Button>
  );
};

export default ButtonEx;
