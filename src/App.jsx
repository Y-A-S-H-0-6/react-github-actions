import DeploymentTest from "./components/DeploymentTest";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Menu />
        <DeploymentTest />
      </main>

      <Footer />
    </>
  );
}

export default App;
