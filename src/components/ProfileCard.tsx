const ProfileCard = () => {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm">
      {/* Cover Image */}
      <div className="h-16 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"></div>

      {/* Profile Info */}
      <div className="relative px-4 pb-4">
        <div className="flex flex-col items-center -mt-8">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full bg-gray-300 border-4 border-white flex items-center justify-center text-2xl">
            🤵
          </div>

          <h3 className="mt-2 font-semibold text-center text-gray-900">
            Aspiring Thought Leader | 10x Engineer | Ninja | Guru
          </h3>
        </div>

        {/* Stats */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Profile views</span>
            <span className="font-semibold text-blue-600">2</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span className="text-gray-600">Post impressions</span>
            <span className="font-semibold text-blue-600">14</span>
          </div>
        </div>

        {/* Saved Templates */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="flex items-center gap-2 text-sm text-gray-700 hover:bg-gray-50 w-full p-2 rounded">
            <span>📋</span>
            <span>My Saved Templates</span>
          </button>
        </div>
      </div>

      {/* Today's Top News */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <h4 className="font-semibold text-sm mb-3">Today's Top News</h4>
        <div className="space-y-3">
          <NewsItem
            title="Bitcoin hits $1M (in 2050)"
            readers="10m readers"
            time="2h ago"
          />
          <NewsItem
            title="Why sleep is outdated"
            readers="52k readers"
            time="4h ago"
          />
          <NewsItem
            title="Gen Z kills the 'Lunch' industry"
            readers="94,201 readers"
            time="6h ago"
          />
          <NewsItem
            title="AI takes your job (good thing)"
            readers="1.2m readers"
            time="1h ago"
          />
        </div>
      </div>
    </div>
  );
};

const NewsItem = ({
  title,
  readers,
  time
}: {
  title: string;
  readers: string;
  time: string;
}) => {
  return (
    <div className="text-xs">
      <div className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">
        {title}
      </div>
      <div className="text-gray-500 mt-1">
        {readers} • {time}
      </div>
    </div>
  );
};

export default ProfileCard;
