import { useState } from "react";
import { MdFormatListBulletedAdd } from "react-icons/md";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); 

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClicked = () => {
    if (!todoName.trim() || !dueDate.trim()) {
      setErrorMessage(" Both Todo Name and Date are required.");
      return;
    }

    onNewItem(todoName, dueDate);
    setDueDate("");
    setTodoName("");
    setErrorMessage(""); 
  };

  return (
    <div className="container text-center">
      <div className="row kg-row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Here"
            value={todoName}
            onChange={handleNameChange}
            className="form-control"
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            value={dueDate}
            onChange={handleDateChange}
            className="form-control"
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={handleAddButtonClicked}
          >
           <MdFormatListBulletedAdd />
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="row mt-2">
          <div className="col">
            <p style={{ color: "red" }}>{errorMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddTodo;
