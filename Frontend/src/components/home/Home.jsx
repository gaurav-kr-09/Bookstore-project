import Navbar from '../shared/Navbar';
import Banner from './Banner';
import FreeBook from './FreeBook';
import Footer from '../shared/Footer';

export default function Home({theme, setTheme}) {
  return (
    <div>
      <Navbar theme={theme} setTheme={setTheme} />
      <Banner />
      <FreeBook />
      <Footer />
    </div>
  )
}
