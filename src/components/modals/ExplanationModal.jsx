export const ExplanationModal = ({ isOpen, onClose, title, description, textColor = "text-brand" }) => {
  if (!isOpen) return null;

  const renderContent = (text) => {
    return text.split('\n').map((line, index) => {
      const trimmedLine = line.trim();

      const processBold = (str) =>
        str.split('**').map((part, i) =>
          i % 2 === 1 ? <b key={i} className={`${textColor} font-black`}>{part}</b> : part
        );

      if (trimmedLine.startsWith('•')) {
        return (
          <li key={index} className="ml-4 mb-1 list-disc">
            {processBold(trimmedLine.replace('•', '').trim())}
          </li>
        );
      }

      return (
        <p key={index} className={trimmedLine ? "mb-2" : ""}>
          {processBold(trimmedLine)}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center bg-slate-900/40 backdrop-blur-md">
      <div className="bg-white w-[90%] sm:max-w-[650px] rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 animate-in zoom-in duration-300 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto custom-scrollbar text-justify gap-y-2 sm:gap-y-3">
        {/* Header */}
        <div className="flex justify-center items-center gap-3">
          <h2 className="flex-shrink-0 text-md sm:text-lg font-black text-slate-800 uppercase tracking-tight">
            {title}
          </h2>
        </div>
        {/* Content Area */}
        <div className="text-regular font-bold text-slate-600 leading-relaxed italic relative z-10 whitespace-pre-line">
          {renderContent(description)}
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="flex-shrink-0 w-full py-3 sm:py-4 bg-brand text-white rounded-xl sm:rounded-2xl font-black uppercase text-regular tracking-[0.2em] hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-brand/20"
        >
          Understand
        </button>
      </div>
    </div>
  );
};