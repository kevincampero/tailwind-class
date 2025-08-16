import { Link } from "react-router-dom";
import ButtonSpecial from "../components/ButtonSpecial";
import Cards from "../components/Cards";

function HomePage() {
  {/* JAVASCRIPT */}

  {/* FIN JAVASCRIPT */}
  
  return (
    <>
    {/* HTML */}
      <main>
        <h1>Login</h1>
        <Link to="/">Home</Link>
        <ButtonSpecial />
        <div className="grid grid-cols-5 p-[150px] gap-4">
          <Cards />
        </div>
      </main>
      {/* FIN HTML */}
    </>
  )
}

export default HomePage;