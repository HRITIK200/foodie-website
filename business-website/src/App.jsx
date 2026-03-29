function App() {
  return (
    <div>

      <nav className="flex justify-between p-5 bg-black text-white">
        <h1 className="text-xl font-bold">Foodie</h1>
        <div className="space-x-4">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <section className="text-center p-20 bg-gray-100">
        <h2 className="text-4xl font-bold">Delicious Food Delivered</h2>
        <p className="mt-4">Fresh and tasty meals at your doorstep</p>
        <button className="mt-6 bg-black text-white px-6 py-2 rounded">
          Order Now
        </button>
      </section>

      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold">Our Services</h2>
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="p-6 border rounded">Online Orders</div>
          <div className="p-6 border rounded">Fast Delivery</div>
          <div className="p-6 border rounded">Fresh Ingredients</div>
        </div>
      </section>

      <section className="p-10 text-center bg-gray-100">
        <h2 className="text-3xl font-bold">Contact Us</h2>
        <p className="mt-4">Email: foodie@email.com</p>
      </section>

    </div>
  )
}

export default App