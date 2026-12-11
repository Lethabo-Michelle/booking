import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <section className="min-h-screen w-full overflow-x-hidden bg-gray-100 p-4 h-full">
        <Header />
        <Main />
        <Navbar />
      </section>
    </>
  );
}

export default App;
