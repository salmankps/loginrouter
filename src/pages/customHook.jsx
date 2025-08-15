import { useNavigate } from "react-router-dom";
import Home from "./home";
export function useSubmit(){

    const navigate = useNavigate();

function submit(e) {
    e.preventDefault();
    navigate("/home");
  }
  return {submit};
}