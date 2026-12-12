import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import UseCases from './pages/UseCases';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';

const pages = { home: Home, about: About, services: ServicesPage, 'use-cases': UseCases, pricing: Pricing, blog: Blog };

export default function App({ page }) {
  const Page = pages[page] ?? Home;
  return (
    <div className="container">
      <Header page={page} />
      <main><Page /></main>
      <Footer />
    </div>
  );
}
