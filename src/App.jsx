import { useState } from 'react'
import AddItem from './components/AddItem'
import ItemList from './components/ItemList'
import './App.css'
const initialList = [
  { id: 1, text: 'Buy groceries' },
  { id: 2, text: 'Finish the project' },
  { id: 3, text: 'Call the plumber' }
];

function App() {
  const [items, setItems] = useState(initialList)

  // Function to add a new item to the list
  const addItem = (text) => {
    const newItem = {
      id: Date.now(), // Simple ID generation using timestamp
      text: text
    }
    setItems(prevItems => [...prevItems, newItem])
  }

  // Function to remove an item from the list
  const removeItem = (id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>My List Manager</h1>
        <p>A simple React app to manage your list items</p>
      </header>
      
      <main className="app-main">
        <AddItem onAddItem={addItem} />
        <ItemList items={items} onRemoveItem={removeItem} />
      </main>
    </div>
  )
}

export default App
