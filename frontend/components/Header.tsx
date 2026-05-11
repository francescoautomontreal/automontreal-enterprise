
export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-black border-b border-red-600 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-black text-white">
          <span className="text-red-600">AUTO</span> MONTREAL
        </h1>

        <nav className="flex gap-6 text-white">
          <a href="#">Home</a>
          <a href="#">Catalogo</a>
          <a href="#">Contatti</a>
        </nav>
      </div>
    </header>
  )
}
