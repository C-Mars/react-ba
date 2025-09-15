
import { Button } from "@/components/retroui/Button";
import AlertEj from "./AlertEj";



const ButtonEx = ({ texto }) => {
  // AlertEj()
  const aletEj = ()=>{alert("Salió")};
  return (
  <Button onClick={aletEj} >{texto}</Button>
);
}

export default ButtonEx;