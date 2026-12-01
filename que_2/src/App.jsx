import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

class Timer extends React.Component {
  state = { seconds: 0 };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return <p>{`Timer: ${this.state.seconds} seconds`}</p>;
  }
}

function TaskList({ tasks, onDelete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={task.id}>
          {`${index + 1}. ${task.text}`}
          <button onClick={() => onDelete(task.id)}>Delete Task</button>
        </li>
      ))}
    </ul>
  );
}

class AddTask extends React.Component {
  state = { text: '' };

  handleAdd = () => {
    if (this.state.text) {
      this.props.onAdd(this.state.text);
      this.setState({ text: '' });
    }
  };

  render() {
    return (
      <div>
        <input
          value={this.state.text}
          onChange={(e) => this.setState({ text: e.target.value })}
        />
        <button onClick={this.handleAdd}>Add Task</button>
      </div>
    );
  }
}

function Footer() {
  return <p style={{ textAlign: 'center' }}>Task Tracker</p>;
}

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => setTasks([...tasks, { id: Date.now(), text }]);
  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id));

  return (
    <div>
      <h1>Task Tracker</h1>
      <Link to="/">Timer</Link> | <Link to="/tasks">Tasks</Link> | <Link to="/add">Add</Link>
      <Routes>
        <Route path="/" element={<Timer />} />
        <Route path="/tasks" element={<TaskList tasks={tasks} onDelete={deleteTask} />} />
        <Route path="/add" element={<AddTask onAdd={addTask} />} />
      </Routes>
      <Footer />
    </div>
  );
}
