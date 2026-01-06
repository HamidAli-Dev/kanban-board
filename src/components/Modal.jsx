const Modal = ({ isOpen, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="backdrop-blur-lg bg-slate-800/90 border border-slate-700/50 rounded-xl p-6 w-96 shadow-2xl">
        <h3 className="text-xl font-semibold text-slate-200 mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
};

export default Modal;
