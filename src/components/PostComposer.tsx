import { useState } from 'react';

const PostComposer = () => {
  const [text, setText] = useState('');

  const generateGrift = () => {
    const grifts = [
      "Just fired my entire team at 3AM. Why? Because lions don't lose sleep over the opinions of sheep. 🦁 Now I'm a solo 10x engineer. Who's hiring?",
      "Slept 2 hours last night. Coded for 22. My wife left me, my kids don't recognize me, but my GitHub contributions graph is PERFECT. #hustle #grindset",
      "UNPOPULAR OPINION: If you're not working weekends, you're basically unemployed. I haven't seen my family since 2019. Agree? 👇",
      "I just turned down a $500K salary to work on my passion project (my 47th failed startup). Money isn't everything when you're disrupting the disruptors. 💡",
      "Day 247 of my morning routine: 3AM ice bath, 2 hours of journaling about synergy, read 4 business books while on the StairMaster. By 6AM I'm ready to crush it! Who's with me?",
      "Just sold my house to invest in my LinkedIn course about how to make money selling LinkedIn courses. It's called vertical integration. Look it up. 📈",
      "I asked my 5-year-old what he wants to be when he grows up. He said 'happy.' I told him that's not a viable business model. He's grounded until he pivots.",
      "Been grinding for 96 hours straight. Just realized I've been replying to my own emails. But that's what NETWORKING is all about! 🤝"
    ];

    setText(grifts[Math.floor(Math.random() * grifts.length)]);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="flex gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-2xl flex-shrink-0">
          🤵
        </div>
        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share a humblebrag about waking up at 3AM..."
            className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />

          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-2">
              <button
                onClick={generateGrift}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-full transition-colors border border-blue-600"
              >
                <span>🤖</span>
                AI Grift Gen
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                <span>📷</span>
                Photo
              </button>
            </div>

            <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostComposer;
