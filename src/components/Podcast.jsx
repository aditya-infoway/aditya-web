import React, { useState } from 'react';
import { Play, Pause, Volume2, Clock, Calendar, TrendingUp, Mic2, ArrowRight } from 'lucide-react';

const podcasts = [
  {
    id: 1,
    title: "The Future of AI",
    host: "Sarah Chen",
    episode: "Episode 42",
    duration: "45 min",
    date: "Jan 8, 2026",
    description: "Exploring breakthrough developments in artificial intelligence and their impact on society.",
    cover: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80",
    trending: true
  },
  {
    id: 2,
    title: "Design Systems Deep Dive",
    host: "Alex Rivera",
    episode: "Episode 28",
    duration: "38 min",
    date: "Jan 5, 2026",
    description: "Building scalable design systems that work across platforms and teams.",
    cover: "https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=400&q=80",
    trending: false
  },
  {
    id: 3,
    title: "Startup Stories",
    host: "Michael Park",
    episode: "Episode 15",
    duration: "52 min",
    date: "Jan 3, 2026",
    description: "Real conversations with founders about the highs and lows of building companies.",
    cover: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&q=80",
    trending: true
  },
  {
    id: 4,
    title: "Code & Coffee",
    host: "Emma Watson",
    episode: "Episode 67",
    duration: "41 min",
    date: "Dec 30, 2025",
    description: "Weekly discussions on coding practices, new frameworks, and developer culture.",
    cover: "https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?w=400&q=80",
    trending: false
  }
];

const Podcast = () => {
  const [playingId, setPlayingId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#013b4f] text-white rounded-full text-sm mb-4">
            <Mic2 className="w-4 h-4 text-white" />
            Featured Content
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#013b4f]">
            Podcasts
          </h1>

          <p className="text-gray-600 max-w-3xl">
            Curated conversations with innovators, creators, and thought leaders shaping the future of technology and design.
          </p>
        </div>

        {/* Podcast Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {podcasts.map((podcast) => (
            <div
              key={podcast.id}
              onMouseEnter={() => setHoveredId(podcast.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-white rounded-2xl border border-gray-200 hover:shadow-xl transition"
            >
              <div className="p-6 flex gap-6">
                {/* Cover */}
                <div className="relative shrink-0">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden">
                    <img
                      src={podcast.cover}
                      alt={podcast.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition"
                    />
                  </div>

                  <button
                    onClick={() => setPlayingId(playingId === podcast.id ? null : podcast.id)}
                    className={`absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl ${
                      hoveredId === podcast.id || playingId === podcast.id ? 'opacity-100' : 'opacity-0'
                    } transition`}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      {playingId === podcast.id ? <Pause /> : <Play className="ml-1" />}
                    </div>
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold">{podcast.title}</h3>
                      <p className="text-sm text-gray-600">{podcast.host}</p>
                    </div>
                    {podcast.trending && (
                      <span className="flex items-center gap-1 text-xs bg-[#013b4f] text-white px-2 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3" /> Trending
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {podcast.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {podcast.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {podcast.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HERO SECTION – FIXED */}
      <div className="w-[90%] max-w-7xl mx-auto py-20">
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=1600&q=80"
            alt="Modern office"
            className="w-full h-64 sm:h-80 md:h-[500px] object-cover"
          />

         <div className="absolute inset-0 bg-black/30 flex flex-col justify-center px-6 md:px-16">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4">
            Welcome to Our Platform
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-white max-w-lg mb-6">
            We create simple, effective, and beautiful web experiences.
          </p>
          <button className="bg-[#013b4f] text-white px-6 py-2 rounded-lg text-base hover:bg-[#013b4f] transition self-start">
            Get Started
          </button>
        </div>

        </div>
      </div>
    </div>
  );
};

export default Podcast;
