"use client";

import { useEffect, useState } from "react";
import Link from 'next/link'; // ✅ أضف هذا السطر
import { getVideos, getNews } from "../../lib/supabaseStorage";
import { getSongs } from "@/functions/songs";
import { getPlaylists } from "../../lib/playlist";
import { getArtists } from "../../lib/artist";

export default function DashboardHome() {
    const [counts, setCounts] = useState({
        songs: 0,
        videos: 0,
        posts: 0,
        playlists: 0,
        artists: 0,
    });
    const [loading, setLoading] = useState(true);
    const [debug, setDebug] = useState("");

    useEffect(() => {
        loadCounts();
    }, []);

    const loadCounts = async () => {
        console.log("🔄 Loading dashboard counts...");
        setDebug("Loading started...");

        try {
            const artists = await getArtists();
            console.log("🎵 Artists result:", artists);
            setDebug(`Artists: ${artists.length} items`);

            const songs = await getSongs().catch(() => []);
            const videos = await getVideos().catch(() => []);
            const posts = await getNews().catch(() => []);
            const playlists = await getPlaylists().catch(() => []);

            setCounts({
                songs: songs?.length || 0,
                videos: videos?.length || 0,
                posts: posts?.length || 0,
                playlists: playlists?.length || 0,
                artists: artists?.length || 0,
            });

            console.log("📊 Final counts:", {
                songs: songs?.length || 0,
                videos: videos?.length || 0, 
                posts: posts?.length || 0,
                playlists: playlists?.length || 0,
                artists: artists?.length || 0
            });

        } catch (error) {
            console.error("❌ Error in loadCounts:", error);
            setDebug(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="p-6 text-white text-xl">
                Loading dashboard data...
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold mb-4 text-white">Overview</h1>

            {/* قسم التصحيح */}
            <div className="bg-yellow-900 rounded-lg p-4">
                <h3 className="text-white font-bold mb-2">Debug Info</h3>
                <p className="text-white text-sm">{debug}</p>
                <div className="flex gap-2 mt-2">
                    <button 
                        onClick={loadCounts}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                    >
                        Reload Data
                    </button>
                    <button 
                        onClick={async () => {
                            const artists = await getArtists();
                            console.log("🔍 Manual artists check:", artists);
                            alert(`Artists: ${artists.length}\nData: ${JSON.stringify(artists)}`);
                        }}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                        Check Artists
                    </button>
                </div>
            </div>

            {/* الإحصائيات */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="bg-black rounded-2xl shadow-md p-6 text-center text-white">
                    <div className="text-gray-500">Songs</div>
                    <div className="text-2xl font-semibold">{counts.songs}</div>
                </div>
                <div className="bg-black rounded-2xl shadow-md p-6 text-center text-white">
                    <div className="text-gray-500">Videos</div>
                    <div className="text-2xl font-semibold">{counts.videos}</div>
                </div>
                <div className="bg-black rounded-2xl shadow-md p-6 text-center text-white">
                    <div className="text-gray-500">Posts</div>
                    <div className="text-2xl font-semibold">{counts.posts}</div>
                </div>
                <div className="bg-black rounded-2xl shadow-md p-6 text-center text-white">
                    <div className="text-gray-500">Playlists</div>
                    <div className="text-2xl font-semibold">{counts.playlists}</div>
                </div>
                <div className="bg-black rounded-2xl shadow-md p-6 text-center text-white">
                    <div className="text-gray-500">Artists</div>
                    <div className="text-2xl font-semibold">{counts.artists}</div>
                </div>
            </div>

            {/* الإجراءات السريعة */}
            <div className="bg-black rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4 text-white">Quick Actions</h2>
                <div className="flex gap-4">
                    <Link 
                        href="/dashboard/artists" 
                        className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition"
                    >
                        Manage Artists
                    </Link>
                    <Link 
                        href="/dashboard/playlists" 
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                    >
                        Manage Playlists
                    </Link>
                </div>
            </div>
        </div>
    );
}