import './App.css'

import BooksList from './components/BooksList'
import Header from './components/Header'
import Layout from './components/Layout'

function App() {

  return (
    <Layout>
       <Header />
      <h1>Opdracht 1 - Books</h1>
     
      <BooksList />
    </Layout>
  )
}

export default App
