import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Form,
  FormControl,
  InputGroup,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function TodoType() {
  function navList() {
    navigate("/list", {
      state: {
        tasks: tasks,
        completedTasks: completedTasks,
      },
    });
  }

  const location = useLocation();
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );
  const [completedTasks, setCompletedTasks] = useState(
    location?.state?.completedTasks?.length > 0
      ? location?.state?.completedTasks
      : []
  );
  const [errorMessage, setErrorMessage] = useState(false);
  const [duplicateMessage, setDuplicateMessage] = useState(false);
  const [placeholder, setPlaceholder] = useState("Enter task to be added");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (task.length > 2) {
      if (tasks.includes(task)) {
        setDuplicateMessage(true);
        setPlaceholder("");
        setTask(" ");
        setTimeout(() => {
          setDuplicateMessage(false);
          setPlaceholder("Enter task to be added");
        }, 3000);
      } else {
        setTasks([...tasks, task]);
        setTask("");
      }
    } else {
      setErrorMessage(true);
      setPlaceholder("");
      setTask(" ");
      setTimeout(() => {
        setErrorMessage(false);
        setPlaceholder("Enter task to be added");
      }, 3000);
    }
  }
  // console.log(tasks);
  
  function handleChange(event) {
    setTask(event.target.value);
  }

  return (
    <>
      <Container>
        <Card className="my-5">
          <CardHeader className="d-flex justify-content-between align-items-center">
            <h1>ToDo App</h1>
            <Button className="bi-list" onClick={navList}>
              {tasks.length}
            </Button>
          </CardHeader>
          <CardBody>
            {errorMessage && (
              <span
                style={{
                  color: "red",
                  fontWeight: "bolder",
                  fontSize: "40px",
                  position: "absolute",
                  bottom: "20px",
                  left: "30px",
                  zIndex: "2",
                }}
              >
                Invalid Task!!!
              </span>
            )}
            {duplicateMessage && (
              <span
                style={{
                  color: "red",
                  fontWeight: "bolder",
                  fontSize: "40px",
                  position: "absolute",
                  bottom: "20px",
                  left: "30px",
                  zIndex: "2",
                }}
              >
                Task already exists!!!
              </span>
            )}
            <Form className="btn-group w-100" onSubmit={handleSubmit}>
              <FormControl
                id="inputarea"
                className="btn btn-light text-start col-8"
                type="text"
                placeholder={placeholder}
                name="task"
                onChange={handleChange}
                value={task}
                disabled={errorMessage || duplicateMessage}
                list="taskList"
                autoComplete="off"
              />
              <datalist id="taskList">
                <option value="Drink Water">Drink Water</option>
                <option value="Have Food">Have Food</option>
                <option value="Have Medicine">Have Medicine</option>
                <option value="Wash Car">Wash Car</option>
                <option value="Wash Clothes">Wash Clothes</option>
              </datalist>
              <Button
                className="btn-success col-1 py-3"
                type="submit"
                disabled={errorMessage || duplicateMessage}
              >
                Add
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </>
  );
}

export default TodoType;
