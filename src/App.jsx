
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Footer from './Component/Footer'
import Header from './Header/header'
import Main from './Main/Main'
import Kompaniya from './pages/Kompaniya'
import Novosti from './pages/Novosti'
import Dostavka from './pages/Dostovka'
import Korzinka from './pages/Korzinka'




function App() {

  return (
    <div className="max-w-[1620px] m-auto">
      <Header></Header>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/компании" element={<Kompaniya />} />
        <Route path="/Новости" element={<Novosti />} />
        <Route path="/Доставка" element={<Dostavka />} />
        <Route path="/korzinka" element={<Korzinka />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App
