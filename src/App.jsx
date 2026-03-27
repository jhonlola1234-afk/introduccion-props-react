import './App.css'
import Card from './components/Card'
import { users } from './seed'
import { New } from './components/New'
function App() {
  return (
    <><section>
      {users.map((user) => (
        <Card info={user} />
      ))}
    </section>
    <New>
      <h1>New Component</h1>
    </New>
    
    
    </>
    
  )
}


export default App
