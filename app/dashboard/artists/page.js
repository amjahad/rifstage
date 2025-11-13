"use client";
import { useEffect, useState } from "react";
import { getArtists, addArtist, updateArtist, deleteArtist } from "../../../lib/artist";

export default function ArtistsManager() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", img: "" });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadArtists();
  }, []);

  const loadArtists = async () => {
    setLoading(true);
    const data = await getArtists();
    setArtists(data);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.img.trim()) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      if (editingId) {
        await updateArtist(editingId, formData);
        setMessage("Artist updated successfully!");
      } else {
        await addArtist(formData);
        setMessage("Artist added successfully!");
      }

      setFormData({ name: "", img: "" });
      setEditingId(null);
      loadArtists();
      
      // إخفاء الرسالة بعد 3 ثواني
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error saving artist: " + error.message);
    }
  };

  const handleEdit = (artist) => {
    setFormData({ name: artist.name, img: artist.img });
    setEditingId(artist.id);
    setMessage("");
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this artist?")) {
      try {
        await deleteArtist(id);
        setMessage("Artist deleted successfully!");
        loadArtists();
        setTimeout(() => setMessage(""), 3000);
      } catch (error) {
        setMessage("Error deleting artist: " + error.message);
      }
    }
  };

  const cancelEdit = () => {
    setFormData({ name: "", img: "" });
    setEditingId(null);
    setMessage("");
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-white text-center">Loading artists...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Manage Artists</h1>
        <a 
          href="/dashboard" 
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition"
        >
          Back to Dashboard
        </a>
      </div>

      {/* رسائل النجاح/الخطأ */}
      {message && (
        <div className={`p-3 rounded-lg mb-4 ${
          message.includes("Error") ? "bg-red-600" : "bg-green-600"
        } text-white`}>
          {message}
        </div>
      )}

      {/* نموذج الإضافة/التعديل */}
      <div className="bg-black rounded-2xl p-6 mb-6">
        <h2 className="text-xl text-white mb-4">
          {editingId ? "✏️ Edit Artist" : "➕ Add New Artist"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 mb-2">Artist Name</label>
              <input
                type="text"
                placeholder="Enter artist name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 rounded bg-gray-800 text-white border border-gray-700 focus:border-yellow-500 focus:outline-none"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-400 mb-2">Image URL</label>
              <input
                type="url"
                placeholder="Enter image URL"
                value={formData.img}
                onChange={(e) => setFormData({ ...formData, img: e.target.value })}
                className="w-full p-3 rounded bg-gray-800 text-white border border-gray-700 focus:border-yellow-500 focus:outline-none"
                required
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg transition font-semibold"
            >
              {editingId ? "Update Artist" : "Add Artist"}
            </button>
            
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* قائمة الفنانين */}
      <div className="bg-black rounded-2xl p-6">
        <h2 className="text-xl text-white mb-4">
          🎵 Artists List ({artists.length})
        </h2>
        
        {artists.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            No artists found. Add your first artist above!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artists.map((artist) => (
              <div key={artist.id} className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition">
                <div className="flex items-start space-x-4">
                  <img
                    src={artist.img}
                    alt={artist.name}
                    className="w-16 h-16 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/80?text=No+Image";
                    }}
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg">{artist.name}</h3>
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => handleEdit(artist)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(artist.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}