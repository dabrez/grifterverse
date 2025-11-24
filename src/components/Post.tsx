interface PostProps {
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: string;
  image?: string;
  time: string;
}

const Post = ({ author, content, image, time }: PostProps) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Post Header */}
      <div className="p-4 flex items-start justify-between">
        <div className="flex gap-3">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-2xl flex-shrink-0">
            {author.avatar}
          </div>
          <div>
            <h4 className="font-semibold text-sm text-gray-900">
              {author.name}
            </h4>
            <p className="text-xs text-gray-600 mt-0.5">{author.title}</p>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              {time} • <span>🌍</span>
            </p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <circle cx="10" cy="4" r="1.5" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="10" cy="16" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-sm text-gray-900 whitespace-pre-line">{content}</p>
      </div>

      {/* Post Image */}
      {image && (
        <div className="px-4 pb-3">
          <img
            src={image}
            alt="Post content"
            className="w-full rounded-lg"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="border-t border-gray-200 px-4 py-3 flex items-center gap-2">
        <PostAction icon="👍" label="Cringe" count={247} />
        <PostAction icon="💬" label="Comment" count={89} />
        <PostAction icon="🔄" label="Regrift" count={34} />
        <PostAction icon="📤" label="Share" />
      </div>
    </div>
  );
};

const PostAction = ({
  icon,
  label,
  count
}: {
  icon: string;
  label: string;
  count?: number;
}) => {
  return (
    <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors flex-1 justify-center">
      <span>{icon}</span>
      <span className="font-medium">{label}</span>
      {count && <span className="text-xs">({count})</span>}
    </button>
  );
};

export default Post;
