import './App.css'
import Card from './components/Card'
import { users } from './seed'
function App() {
  return (
    <section>
      {
        users.map((user) => (
          <Card info={user} />
        ))
      }
    </section>
  )
}

export default App
