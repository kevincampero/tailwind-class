import { useState } from "react";

function UserPage() {
  {/*JAVASCRIPT*/ }
  const [nombre, setNombre] = useState<string>('Juan');
  const [apellido, setApellido] = useState<string>('Mamani');


  {/*FIN JAVASCRIPT*/ }

  {/*HTML*/ }
  return (
    <div className="flex flex-col">
      <div className="flex gap-2">
        <h1>{nombre}</h1>
        <p>{apellido}</p>
      </div>

      <div>
        <button onClick={() => setNombre('Pedro')} className="bg-gray-400 p-4 text-white cursor-pointer">
          Llamar a Pedro
        </button>
        <button onClick={() => setNombre('Juan')} className="bg-blue-400 p-4 text-white cursor-pointer">
          Llamar a Juan
        </button>
      </div>

      <div className="max-w-[300px]">
        <input
          className="shadow-lg border"
          type="text"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
        />
      </div>
      
    </div>
  )
  {/*FIN HTML*/ }
}

export default UserPage;