function Header() {
  return (
    <>
      <h2>Header Component</h2>
    </>
  );
}
export function Fruits() {
  return (
    <>
      <h2>Apple</h2>
    </>
  );
}

export function Car() {
  const cars = ["FORD", "BMW", "AUDI"];
  return (
    <>
      <h2>My Cars.</h2>
      <ul>
        {cars.map((car) => (
          <li>I am a {car}</li>
        ))}
      </ul>
    </>
  );
}

export function Demo(props) {
  return (
    <>
      <h4>
      I am a {props.color} {props.brand} {props.model}
      </h4>
      <h4> The car is from{props.year}!</h4>
    </>
  );
}

export default Header;
