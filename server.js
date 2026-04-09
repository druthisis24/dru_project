const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

const PORT = 3000;

// 🎵 Mood-based music links (YouTube)
const music = {
  happy: [
    {
      name: "Happy - Pharrell Williams",
      url: "https://www.youtube.com/watch?v=ZbZSe6N_BXs"
    },
    {
      name: "Can't Stop The Feeling",
      url: "https://www.youtube.com/watch?v=ru0K8uYEZWw"
    }
  ],
  sad: [
    {
      name: "Someone Like You - Adele",
      url: "https://www.youtube.com/watch?v=hLQl3WQQoQ0"
    },
    {
      name: "Let Her Go - Passenger",
      url: "https://www.youtube.com/watch?v=RBumgq5yVrA"
    }
  ],
  stressed: [
    {
      name: "Weightless (Relaxing Music)",
      url: "https://www.youtube.com/watch?v=UfcAVejslrU"
    },
    {
      name: "Meditation Calm Music",
      url: "https://www.youtube.com/watch?v=inpok4MKVLM"
    }
  ]
};

// 🧠 Activities
const activities = {
  happy: ["Dance", "Go out with friends", "Listen to music"],
  sad: ["Watch a movie", "Talk to a friend", "Write journal"],
  stressed: ["Meditate", "Take deep breaths", "Go for a walk"]
};

app.get("/recommend/:mood", (req, res) => {
  const mood = req.params.mood;

  res.json({
    mood,
    activities: activities[mood] || [],
    songs: music[mood] || []
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});