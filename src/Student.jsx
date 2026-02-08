function Student(props) {
  return (
    <div className="card">
      <h3>Name: {props.name}</h3>
      <p>Department: {props.dept}</p>
      <p>Year: {props.year}</p>
    </div>
  );
}

export default Student;
