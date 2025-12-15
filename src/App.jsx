import './App.css'
import Layout from './Layout'

function App() {
  const user = { name: "Pratibha", role: "Admin" };
  return (
    <>
      <Layout user={user} />


    </>
  )
}

export default App
