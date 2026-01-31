import Reac, {useEffect} from "react";
import { useLocation } from "react-router-dom";

const ScrollY = () => {
	 const { pathname } = useLocation();

   useEffect(() => {
     window.scrollTo(0, 0);
   }, [pathname]);

   return null;
}

export default ScrollY