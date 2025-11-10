export default function TaskItem({ task }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '10px',
      marginBottom: '10px',
      backgroundColor: task.completed ? '#e0ffe0' : '#fff'
    }}>
      <input type="checkbox" checked={task.completed} readOnly />
      <span style={{ marginLeft: '10px' }}>{task.title}</span>
    </div>
  )
}
