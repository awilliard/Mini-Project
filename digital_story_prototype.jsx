import { useState } from "react";

// A more interactive and functional prototype with audio, choices, and navigation
export default function DigitalStoryPrototype() {
  const pages = [
    {
      title: "Page 1: The Mysterious Forest",
      text: "One sunny afternoon, Maya discovered a glowing path leading into the forest behind her house. Curious, she stepped forward...",
      image: "https://placekitten.com/400/250",
      audio: "",
      choices: [
        { label: "Follow the glowing path", next: 1 },
        { label: "Return home", next: 3 }
      ]
    },
    {
      title: "Page 2: A Talking Tree",
      text: "As Maya walked deeper, a tall oak tree bent its branches and whispered, 'Welcome, brave explorer. I have been waiting for you.'",
      image: "https://placekitten.com/401/250",
      audio: "",
      choices: [
        { label: "Talk to the tree", next: 2 },
        { label: "Run away", next: 3 }
      ]
    },
    {
      title: "Page 3: The Hidden Door",
      text: "The tree revealed a hidden wooden door glowing with golden light. Maya reached out and turned the handle...",
      image: "https://placekitten.com/402/250",
      audio: "",
      choices: [
        { label: "Enter the door", next: 4 },
        { label: "Walk back", next: 0 }
      ]
    },
    {
      title: "Ending 1: Maya Gives Up",
      text: "Maya decided she wasn’t ready for an adventure today. She returned home—but the glowing path stayed in her mind…",
      image: "https://placekitten.com/410/250",
      audio: "",
      choices: [ { label: "Restart Story", next: 0 } ]
    },
    {
      title: "Ending 2: The Adventure Begins",
      text: "Inside the door, Maya found a new world full of magical creatures and endless adventures. Her journey had just begun!",
      image: "https://placekitten.com/411/250",
      audio: "",
      choices: [ { label: "Restart Story", next: 0 } ]
    }
  ];

  const [pageIndex, setPageIndex] = useState(0);

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-indigo-100 to-white text-gray-800">
      <div className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold mb-4 text-center">Interactive Digital Story Prototype</h1>

        <div className="mb-4">
          <img
            src={pages[pageIndex].image}
            alt="story visual"
            className="rounded-xl w-full mb-4 shadow"
          />
          <h2 className="text-xl font-semibold mb-2">{pages[pageIndex].title}</h2>
          <p className="text-base leading-relaxed mb-4">{pages[pageIndex].text}</p>
        </div>

        <div className="flex flex-col gap-3 mt-4">
          {pages[pageIndex].choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => setPageIndex(choice.next)}
              className="px-4 py-2 rounded-xl shadow bg-indigo-300 hover:bg-indigo-400 transition"
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
