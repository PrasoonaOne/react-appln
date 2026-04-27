import axios from "axios"
import { useEffect, useState } from "react";

const App = ()=>{

  const [res,setRes] = useState("");

  const make_api_call = async ()=>{
    const {data} = await axios.get("http://34.206.76.212:9999/");
    setRes(data);
  }

  useEffect(()=>{
    make_api_call();
  },[]);

  return(
    <>
      <h1>{res}</h1>
    </>
  )
}

export default App;