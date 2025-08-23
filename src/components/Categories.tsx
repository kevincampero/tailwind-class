
	import { Link } from "react-router-dom";
// Simulamos el JSON importándolo o pegándolo directamente
const categorias = [
  {
    nombre: "Electrónica",
    color: "#1E90FF",
    imagenUrl: "https://cdn-icons-png.flaticon.com/512/747/747376.png",
    redirect: "/electronica"
  },
  {
    nombre: "Ropa",
    color: "#FF1493",
    imagenUrl: "https://cdn-icons-png.flaticon.com/512/892/892458.png",
    redirect: "/ropa"
  },
  {
    nombre: "Hogar",
    color: "#32CD32",
    imagenUrl: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
    redirect: "/hogar"
  },
  {
    nombre: "Juguetes",
    color: "#FFD700",
    imagenUrl: "https://cdn-icons-png.flaticon.com/512/1688/1688400.png",
    redirect: "/juguetes"
  }
  
];

export default function Categories() {
  return (
    <div className="w-full h-60 bg-[#000]" >
      <h1 className="text-white text-xl font-bold mb-4">Catálogo de Categorías</h1>
      <div className="grid md:grid-cols-4 gap-4 p-4 bg-[green]">
        {categorias.map((cat, index) => (
          <Link
            to={cat.redirect}
            key={index}
            className="rounded-lg p-4 flex flex-col items-center text-center hover:shadow-md"
            style={{ backgroundColor: cat.color }}>
            <img src={cat.imagenUrl} alt={cat.nombre} className="w-16 h-16 mb-2" />
            <p className="text-white font-medium">{cat.nombre}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
