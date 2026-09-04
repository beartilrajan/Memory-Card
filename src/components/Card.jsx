export default function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt="" onClick={props.functionsent}/>
      <p>{props.name}</p>
    </div>
  );
}
