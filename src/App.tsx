import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import ChefSpecial from './components/ChefSpecial';
import Reservation from './components/Reservation';
import Footer from './components/Footer';
import './styles/components.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <ChefSpecial />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
