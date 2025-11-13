"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Playlists() {
  const [artists, setArtists] = useState([]);

  useEffect(() => {
    const fetchArtists = async () => {
      const { data, error } = await supabase.from("artist").select("*").order("id");
      if (!error) setArtists(data);
    };
    fetchArtists();
  }, []);

  return (
    <section className="text-center py-12">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-yellow-600 tracking-wide">
        A TUNE FOR EVERY VIBE
      </h2>
      <p className="text-gray-500 mb-12 text-lg">
        Explore playlists for any moment of your day
      </p>

      <div className="flex justify-center gap-0 md:gap-2 relative">
        {artists.map((artist, i) => {
          const angle = (i - (artists.length - 1) / 2) * 8;

          return (
            <div
              key={artist.id}
              style={{ transform: `rotate(${angle}deg)` }}
              className="relative w-32 h-40 md:w-44 md:h-56 -mx-6 md:-mx-8 cursor-pointer group 
              transition-transform duration-500 hover:scale-110 hover:-translate-y-6 hover:rotate-0 hover:z-50"
            >
              <div className="absolute inset-0 rounded-xl overflow-hidden shadow-lg transition-all duration-500 group-hover:shadow-2xl">
                <img
                  src={artist.img}
                  alt={artist.name}
                  className="w-full h-full object-cover transition duration-500 group-hover:brightness-75"
                />
                <div className="absolute inset-0 flex items-end justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500">
                  <p className="text-white text-lg font-semibold mb-3 drop-shadow-lg">
                    {artist.name}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}