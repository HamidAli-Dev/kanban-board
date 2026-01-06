import Button from "./Button";

const Navbar = ({ onAddColumn }) => {
  return (
    <nav className="backdrop-blur-lg bg-slate-900/30 border-b border-slate-700/50 sticky top-0 z-50">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Kanban Board
          </h1>
        </div>
        <Button onClick={onAddColumn}>+ Add Column</Button>
      </div>
    </nav>
  );
};

export default Navbar;
