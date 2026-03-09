import './App.css'
import Header from './components/header.jsx'
import Footer from './components/Footer.jsx'
import Botao from './components/Botao.jsx'

function App() {

  return (
      <>
        <Header />
        <div>
            <h1>Olá, Mundo React!</h1>
            <p>Editando o App.jsx</p>
        </div>
        <div>
            <p>Testando novos elementos</p>
          </div>
        <Botao />
        <Footer />
      </>
  )
}

export default App
