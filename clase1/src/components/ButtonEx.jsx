import { Button } from "@/components/retroui/Button";
import AlertEj from "./AlertEj";

const ButtonEx = ({ texto }) => {
  // AlertEj()
  const aletEj = () => {
    alert("Salió");
  };
  return (
    <Button className="m-2" onClick={aletEj}>
      {texto}
    </Button>
  );
};

export default ButtonEx;
