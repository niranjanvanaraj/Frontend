import { useEffect, useState } from "react";
import axios from "axios";
import StudentList from "./StudentList";

function App() {
  // const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   axios
  //     .get("https://fakestoreapi.com/products")
  //     .then((response) => {
  //       setProducts(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // }, []);

  const [student,setstudent]=useState([]);

  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then ((event)=>{
      setstudent(event.data);
    })
    .catch((error) => {
        console.log(error);
      })
  },[])

  return (
    <>
    <StudentList student={student}/>
    </>
  );
}

export default App;