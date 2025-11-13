"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function ArtistManager() {
  const [artists, setArtists] = useState([]);
  const [newName, setNewName] = useState("");
  const [newImg, setNewImg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    const { data, error } = await supabase.from("artist").select("*").order("id");
    if (!error) setArtists(data);
  };

  const addArtist = async () => {
    if (!newName || !newImg) return alert("المرجو إدخال الاسم والرابط!");
    setLoading(true);
    const { error } = await supabase.from("artist").insert([{ name: newName, img: newImg }]);
    setLoading(false);
    if (error) alert("خطأ أثناء الإضافة!");
    else {
      setNewName("");
      setNewImg("");
      fetchArtists();
    }
  };

  const deleteArtist = async (id) => {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    const { error } = await supabase.from("artist").delete().eq("id", id);
    if (!error) fetchArtists();
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">🎤 إدارة الفنانين (Artist)</h2>

      {/* إضافة فنان جديد */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="اسم الفنان"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="border rounded px-3 py-2 w-full md:w-1/3"
        />
        <input
          type="text"
          placeholder="رابط الصورة"
          value={newImg}
          onChange={(e) => setNewImg(e.target.value)}
          className="border rounded px-3 py-2 w-full md:w-1/2"
        />
        <button
          onClick={addArtist}
          disabled={loading}
          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 disabled:opacity-50"
        >
          {loading ? "جاري الإضافة..." : "➕ إضافة"}
        </button>
      </div>

      {/* عرض الفنانين */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {artists.map((a) => (
          <div
            key={a.id}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >
            <img src={a.img} alt={a.name} className="w-full h-40 object-cover" />
            <div className="p-2 flex justify-between items-center">
              <p className="font-medium">{a.name}</p>
              <button
                onClick={() => deleteArtist(a.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}