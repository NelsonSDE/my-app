import AddItem from './components/AddItem'
import ItemList from './components/ItemList'
import './App.css'
const initialList = [
  { id: 1, text: 'Buy groceries' },
  { id: 2, text: 'Finish the project' },
  { id: 3, text: 'Call the plumber' }
];

function App() {

  return (
    <div className="app">
      <header className="app-header">
        <h1>My List Manager</h1>
        <p>A simple React app to manage your list items</p>
      </header>
      
      <main className="app-main">
        <AddItem />
        <ItemList items={initialList} />
      </main>
    </div>
  )
}

export default App
