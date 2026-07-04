function BatchStatus({ totalStudents }) {
  // 1. if...else
  let ifElseMessage = "";

  if (totalStudents === 0) {
    ifElseMessage = "No Students Found";
  } else if (totalStudents <= 5) {
    ifElseMessage = "Small Batch";
  } else {
    ifElseMessage = "Large Batch";
  }

  // 2. switch
  let switchMessage = "";

  switch (true) {
    case totalStudents === 0:
      switchMessage = "No Students Found";
      break;

    case totalStudents <= 5:
      switchMessage = "Small Batch";
      break;

    default:
      switchMessage = "Large Batch";
  }

  return (
    <div className="batch">
      <h2>Batch Information</h2>

      <p>Using if...else: {ifElseMessage}</p>

      <p>Using switch: {switchMessage}</p>

      <p>
        Using Ternary:{" "}
        {totalStudents === 0
          ? "No Students Found"
          : totalStudents <= 5
          ? "Small Batch"
          : "Large Batch"}
      </p>

    </div>
  );
}

export default BatchStatus;