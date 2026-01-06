import KanbanBoard from './pages/KanbanBoard';
import DragDropProvider from './components/DragDropProvider';

function App() {
  return (
    <DragDropProvider>
      <KanbanBoard />
    </DragDropProvider>
  );
}

export default App;