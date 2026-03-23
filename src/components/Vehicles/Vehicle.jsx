export default function Vehicle(props) {
  return (
    <div className="bus-container" onClick={props.onClick}>
      <div className="header">
        <p className="title">{props.vehicle.name}</p>
        <p className="status">On Route</p>
      </div>
      <p className="coords">
        {props.vehicle.lat}° N, {props.vehicle.lng}° W
      </p>
    </div>
  );
}
