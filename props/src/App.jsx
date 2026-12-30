import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className="parent">
      <Card user='Deepika' img= 'https://images.unsplash.com/photo-1778336594780-5c7a55398227?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIzMnxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
      <Card user='Rohan' img= 'https://images.unsplash.com/photo-1704748429943-12b2d04092e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIzNnxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>

    </div>
  )
}

export default App