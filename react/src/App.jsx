import Header, {Fruits, Car,Demo} from "./components/Header";

function App() {
  const userName = "Nayan Sankaliya";
  let x = 20;
  let y = 30;
  function hello() {
    alert("Hello React!");
  }

  return (
    <div className="container">
      <h1>Hello World!! </h1>
      <Header></Header>
      <Fruits></Fruits>
      <Car color="Blue"></Car>
      <h2>{userName}</h2>
      <h2>{x * y}</h2>
      <Demo color="Red" model="Mustang" brand="Ford" year={1969}></Demo>
      <button onClick={hello}>Click Me!</button>
    </div>
  );
}

export default App;
