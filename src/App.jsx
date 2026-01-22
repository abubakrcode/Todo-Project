import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit, FaTrash, FaSave, FaCheck } from "react-icons/fa";

function App() {
  const [todo, settodo] = useState("");
  const [todos, settodos] = useState([]);
  useEffect(() => {
    let todostring = localStorage.getItem("todos");
    if (todostring) {
      let storedtodos = JSON.parse(todostring);
      settodos(storedtodos);
    }
  }, []);

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const handleAdd = () => {
    const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
    settodos(newTodos);
    settodo("");
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  const handleEdit = (e, id) => {
    let tdos = todos.filter((item) => {
      return item.id === id;
    });
    settodo(tdos[0].todo);
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    settodos(newtodos);
    localStorage.setItem("todos", JSON.stringify(newtodos));
  };
  const handleDelete = (e, id) => {
    console.log(`your id is ${id}`);
    let newtodos = todos.filter((item) => {
      return item.id !== id;
    });
    settodos(newtodos);
    localStorage.setItem("todos", JSON.stringify(newtodos));
  };
  const handleChange = (e) => {
    settodo(e.target.value);
  };
  const handleChechbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted;
    settodos(newtodos);
    localStorage.setItem("todos", JSON.stringify(newtodos));
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5  bg-slate-300 h-[85vh] w-[95vw] ">
        <div className="addtodo">
          <h2 className="text-lg font-bold text-center">Add Todos</h2>
          <div className="inner flex my-2 w-full items-center ">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              className=" rounded-md font-medium text-gray-500 px-2 py-1 w-[85vw]"
            />
            <button
              onClick={handleAdd}
              disabled={todo.length < 3}
              className="bg-slate-700 disabled:bg-slate-300  text-white font-bold px-3 py-1 rounded-md mx-3 hover:bg-slate-800"
            >
              <FaSave />
            </button>
          </div>
        </div>
        <div className="yourtodo my-5">
          <h2 className="text-lg font-bold text-center ">Your Todos</h2>
          <div className="todos flex justify-center flex-wrap ">
            {todos.length === 0 && (
              <div className=" text-5xl font-bold  flex justify-center items-center m-auto text-nowrap">
                No Todo's
              </div>
            )}
            {todos.map((item) => {
              return (
                <div
                  key={item.id}
                  className="todo flex my-2  w-[90vw] justify-between"
                >
                  <div className="aside flex items-center  ">
                    <input
                      className="w-4 h-4"
                      onChange={handleChechbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      name={item.id}
                      id=""
                    />
                    <div
                      className={
                        item.isCompleted
                          ? "line-through mx-2 font-semibold"
                          : "mx-2 font-semibold"
                      }
                    >
                      {item.todo}
                    </div>
                  </div>
                  <div className="btn flex justify-center flex-nowrap items-center">
                    <button
                      onClick={(e) => {
                        handleEdit(e, item.id);
                      }}
                      id=""
                      className="bg-slate-700 text-white font-bold px-3 py-1 rounded-md mx-1 hover:bg-slate-800"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                      className="bg-slate-700 text-white font-bold px-3 py-1 rounded-md mx-1 hover:bg-slate-800 "
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
