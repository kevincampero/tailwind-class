import { Link } from "react-router-dom";
import Cards from "../components/Cards";
import Categories from "../components/Categories";

function HomePage() {
  {/* JAVASCRIPT */}

  {/* FIN JAVASCRIPT */}
  
  return (
    <>
    {/* HTML */}
      <main>
        <h1>Home</h1>
          <Link to="/login">Iniciar sesión</Link>
          <Categories/>
        <div className="grid grid-cols-5 p-[150px] gap-4">
         
          <Cards />
          
        </div>
      </main>
      {/* FIN HTML */}
    </>
  )
}

export default HomePage;