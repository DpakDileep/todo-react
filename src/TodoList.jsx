import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CardHeader,
  Container,
  FormControl,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function TodoList() {
  const navigate = useNavigate();
  const location = useLocation();

  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );

  const [completedTasks, setCompletedTasks] = useState(
    location?.state?.completedTasks?.length > 0
      ? location?.state?.completedTasks
      : []
  );

  const [disabled, setDisabled] = useState(true);

  function navType() {
    navigate("/", {
      state: {
        tasks: tasks,
        completedTasks: completedTasks,
      },
    });
  }

  function handleDone(task, index) {
    if (completedTasks.includes(task)) {
      setCompletedTasks(completedTasks.filter((ctasks) => ctasks !== task));
    } else {
      setCompletedTasks([...completedTasks, task]);
    }
  }
  // console.log(completedTasks);

  function handleDelete(task, index) {
    setTasks(tasks.filter((dtask) => dtask !== task));
    setCompletedTasks(completedTasks.filter((ctasks) => ctasks !== task));
  }

  function handleChange(event) {
    setEditTask(event.target.value);
  }

  function handleEdit(task, index) {
    setDisabled(false);
  }

  return (
    <>
      <Container className="my-5">
        <Card>
          <CardHeader className="d-flex align-items-center">
            <Button className="bi-box-arrow-left me-3" onClick={navType} />
            <h1>Tasks:{tasks.length}</h1>
            <h1>done:{completedTasks.length}</h1>
          </CardHeader>
          <CardBody>
            {tasks.map((task, index) => {
              return (
                <ButtonGroup className="w-100 border mb-2" key={index}>
                  <Button
                    className={
                      completedTasks.includes(task)
                        ? "btn btn-success bi bi-check2-circle col-1 py-3"
                        : "btn btn-warning bi bi-circle col-1 py-3"
                    }
                    onClick={() => handleDone(task, index)}
                  />
                  <FormControl
                    className="btn btn-light col-8 text-start px-5"
                    type="text"
                    disabled={disabled}
                    onChange={handleChange}
                    value={task}
                  />
                  <Button
                    className="bi bi-pen col-1"
                    onClick={() => handleEdit(task, index)}
                  />
                  <Button
                    className="btn btn-danger bi bi-trash col-1"
                    onClick={() => handleDelete(task, index)}
                  />
                </ButtonGroup>
              );
            })}
          </CardBody>
        </Card>
      </Container>
    </>
  );
}

export default TodoList;
