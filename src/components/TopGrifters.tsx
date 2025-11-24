const TopGrifters = () => {
  const grifters = [
    {
      name: "Chad G. Ptsmith",
      title: "AI Prompt Engineer | I teach you how to talk to robots | Ex-Google Janitor",
      avatar: "😎"
    },
    {
      name: "Brenda 'Boss' Babe",
      title: "CEO of My Own Life | Essential Oils Changed Everything | WAG",
      avatar: "💅"
    },
    {
      name: "Crypto Kyle",
      title: "Web3 Native | Ape Holder | WAGMI | Not Financial Advice",
      avatar: "🦧"
    },
    {
      name: "Gary Vee-alike",
      title: "Sleep is for the Weak | I buy garbage at garage sales",
      avatar: "📢"
    },
    {
      name: "Tobi Techlead",
      title: "Ex-Meta, Ex-Netflix, Ex-Wife | 10x Engineer (as a millionaire)",
      avatar: "🤓"
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          Top Grifters 🏆
        </h3>
        <button className="text-gray-400 hover:text-gray-600">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <circle cx="8" cy="8" r="1" />
            <circle cx="8" cy="3" r="1" />
            <circle cx="8" cy="13" r="1" />
          </svg>
        </button>
      </div>

      <div className="divide-y divide-gray-200">
        {grifters.map((grifter, index) => (
          <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl flex-shrink-0">
                {grifter.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-gray-900 truncate">
                  {grifter.name}
                </h4>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {grifter.title}
                </p>
                <button className="mt-2 px-4 py-1.5 border-2 border-blue-600 text-blue-600 font-semibold text-sm rounded-full hover:bg-blue-50 transition-colors flex items-center gap-1">
                  <span>🔗</span>
                  Connect
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200">
        <button className="text-sm text-gray-600 hover:text-blue-600 font-medium flex items-center gap-1">
          View all Leaderboard
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default TopGrifters;
