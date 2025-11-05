import React, { useState } from 'react'

const Product = () => {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [desc, setDesc] = useState('')
  const [products, setProducts] = useState([])

  const handleAddProduct = () => {
    if (name.trim() && price.trim()) {
      const newProduct = { name, price, desc }
      setProducts([...products, newProduct])
      // Reset input fields after adding
      setName('')
      setPrice('')
      setDesc('')
    } else {
      alert('Please fill name and price!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Products</h1>

      {/* Product List Display */}
      <div className="w-full max-w-lg bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-3 text-gray-700">Added Products:</h2>
        {products.length === 0 ? (
          <p className="text-gray-500">No products added yet.</p>
        ) : (
          <ul className="space-y-2">
            {products.map((p, index) => (
              <li
                key={index}
                className="flex justify-between items-center border border-pink-300 rounded p-2 bg-pink-50"
              >
                <span className="font-medium text-gray-800">
                  {p.name} - <span className="text-pink-600">${p.price}</span>
                </span>
                {p.desc && <span className="text-sm text-gray-500">{p.desc}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Input Fields */}
      <div className="flex flex-col space-y-4 w-full max-w-md bg-white p-6 rounded-lg shadow-lg">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter product name..."
          className="border border-pink-500 p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price..."
          className="border border-pink-500 p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Enter description (optional)..."
          className="border border-pink-500 p-2 rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <button
          onClick={handleAddProduct}
          className="px-6 py-2 bg-pink-500 text-white font-semibold rounded hover:bg-pink-600 transition-colors duration-300"
        >
          Add Product
        </button>
      </div>
    </div>
  )
}

export default Product
