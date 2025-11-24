import PostComposer from './PostComposer';
import Post from './Post';

const Feed = () => {
  const posts = [
    {
      author: {
        name: "Chad G. Ptsmith",
        title: "AI Prompt Engineer | I teach you how to talk to robots | Ex-Google Janitor",
        avatar: "😎"
      },
      content:
        "I fired my top performer today. Why? He left at 5:01 PM. We are a family here. And families don't sleep. If you aren't willing to bleed for the Q3 OKRs, you don't belong in my orbit.\n\nAgree? 👇",
      time: "4h",
      image: undefined
    },
    {
      author: {
        name: "Brenda 'Boss' Babe",
        title: "CEO of My Own Life | Essential Oils Changed Everything",
        avatar: "💅"
      },
      content:
        "Just manifested a $10M Series A by journaling and drinking celery juice at 4AM! 🙏✨\n\nThe VCs said my pitch deck was \"incomprehensible\" and \"not a real business\" but I knew they were just testing my resilience. \n\nTurns out they funded my competitor instead but that's just the universe redirecting my energy! 💫",
      time: "6h"
    },
    {
      author: {
        name: "Crypto Kyle",
        title: "Web3 Native | Ape Holder | WAGMI",
        avatar: "🦧"
      },
      content:
        "UNPOPULAR OPINION: If you still use EMAIL in 2024, you're ngmi. \n\nI only communicate via blockchain now. My wife divorced me because I sent the papers as an NFT and she refused to buy ETH to view them. \n\nHer loss. I'm married to the grind now. 💍⛓️",
      time: "8h"
    },
    {
      author: {
        name: "Gary Vee-alike",
        title: "Sleep is for the Weak | I buy garbage at garage sales",
        avatar: "📢"
      },
      content:
        "You're all SOFT. I see people complaining about 'work-life balance' 🤮\n\nLet me tell you something: I wake up at 2:47 AM (yes, exactly), do 500 burpees, read 11 business books, record 47 TikToks, and flip 23 garage sale items before my ACTUAL work day starts at 6 AM.\n\nYou want balance? Get a scale. You want success? GRIND. 💪🔥",
      time: "12h"
    },
    {
      author: {
        name: "Tobi Techlead",
        title: "Ex-Meta, Ex-Netflix, Ex-Wife | 10x Engineer (as a millionaire)",
        avatar: "🤓"
      },
      content:
        "Just shipped a new feature in production at 3 AM on a Friday. \n\nWhy? Because I'm COMMITTED to EXCELLENCE. \n\nSure, it broke the entire site and cost the company $2M in revenue, but at least I showed INITIATIVE. They can't fire me, I'm too valuable. \n\nActually they did fire me. But joke's on them - now I'm starting a course on how to get fired with dignity. $997. Link in bio. 🎓",
      time: "1d"
    }
  ];

  return (
    <div className="space-y-4">
      {/* Sort Options */}
      <div className="flex items-center justify-between bg-white rounded-lg border border-gray-200 shadow-sm px-4 py-3">
        <span className="text-sm text-gray-600">Sort by:</span>
        <select className="text-sm font-medium text-gray-900 bg-transparent border-none focus:outline-none cursor-pointer">
          <option>Most Cringe</option>
          <option>Top Grift</option>
          <option>Recent Delusions</option>
          <option>Peak Hustle</option>
        </select>
      </div>

      {/* Post Composer */}
      <PostComposer />

      {/* Posts Feed */}
      {posts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
};

export default Feed;
