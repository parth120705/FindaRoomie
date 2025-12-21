import { useEffect, useState } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';
import MapComponent from '../../components/MapComponent';
import { Map, List, Search, MapPin, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function RoomsPage() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('list');
    const [searchQuery, setSearchQuery] = useState('');
    const [mapCenter, setMapCenter] = useState(null);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async (query = '') => {
        try {
            setLoading(true);
            const params = query ? { q: query } : {};
            const endpoint = query ? '/rooms/search' : '/rooms';
            const { data } = await api.get(endpoint, { params });
            setRooms(data.data || []);
        } catch (error) {
            console.error('Error fetching rooms:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            fetchRooms();
            return;
        }

        setSearching(true);
        try {
            await fetchRooms(searchQuery);
            const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`;
            const { data: geoData } = await axios.get(geoUrl);

            if (geoData && geoData.length > 0) {
                const { lat, lon } = geoData[0];
                setMapCenter([parseFloat(lat), parseFloat(lon)]);
            }
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setSearching(false);
        }
    };

    return (
        <div className="container mx-auto p-4 min-h-screen">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight mb-2">Explore Rooms</h1>
                    <p className="text-base-content/60">Find your next home in major cities</p>
                </div>

                <div className="flex w-full md:w-auto gap-3 items-center flex-col sm:flex-row">
                    <form onSubmit={handleSearch} className="relative w-full sm:w-80 md:w-96 group">
                        <input
                            type="text"
                            placeholder="Search city, zip, or room..."
                            className="input input-lg input-bordered w-full pl-12 shadow-sm rounded-2xl border-base-300 focus:border-primary/50 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Search className="absolute left-4 top-4 text-base-content/40 w-5 h-5 group-focus-within:text-primary transition-colors" />
                        {searching && <Loader2 className="absolute right-4 top-4 w-5 h-5 animate-spin text-primary" />}
                    </form>

                    <div className="bg-base-200 p-1.5 rounded-2xl flex shadow-inner">
                        <button
                            className={`btn btn-sm px-4 rounded-xl transition-all ${viewMode === 'list' ? 'btn-white shadow text-primary font-bold' : 'btn-ghost text-base-content/60'}`}
                            onClick={() => setViewMode('list')}
                        >
                            <List size={18} className="mr-2" /> List
                        </button>
                        <button
                            className={`btn btn-sm px-4 rounded-xl transition-all ${viewMode === 'map' ? 'btn-white shadow text-primary font-bold' : 'btn-ghost text-base-content/60'}`}
                            onClick={() => setViewMode('map')}
                        >
                            <Map size={18} className="mr-2" /> Map
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            {viewMode === 'map' ? (
                <div className="h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl border border-base-200">
                    <MapComponent rooms={rooms} center={mapCenter} />
                </div>
            ) : (
                <>
                    {loading && !rooms.length && !searching ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map(i => <div key={i} className="skeleton h-96 w-full rounded-3xl"></div>)}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                            {rooms.length > 0 ? (
                                rooms.map((r) => (
                                    <div key={r._id} className="card bg-base-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-3xl overflow-hidden border border-base-200 group">
                                        <figure className="relative h-64 overflow-hidden">
                                            {r.images?.[0]?.url ? (
                                                <img
                                                    src={r.images[0].url}
                                                    alt={r.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="bg-base-300 w-full h-full flex items-center justify-center text-base-content/30 italic">No Image</div>
                                            )}

                                            <div className="absolute top-4 right-4 badge badge-light py-3 px-4 font-bold shadow-lg backdrop-blur-md bg-white/90 text-gray-900 border-0">
                                                ₹{r.rent?.amount?.toLocaleString()} <span className="font-normal text-xs ml-1 text-gray-500">/mo</span>
                                            </div>

                                            {r.isNew && (
                                                <div className="absolute top-4 left-4 badge badge-secondary shadow-lg font-bold">NEW</div>
                                            )}
                                        </figure>

                                        <div className="card-body p-6">
                                            <h2 className="card-title text-xl font-bold truncate mb-1">
                                                {r.title}
                                            </h2>
                                            <div className="flex items-center text-base-content/60 text-sm mb-4">
                                                <MapPin size={14} className="mr-1" />
                                                <span className="truncate">{r.location?.city || 'Unknown City'}, {r.location?.state}</span>
                                            </div>

                                            <div className="flex gap-2 mb-6 flex-wrap">
                                                {r.amenities?.slice(0, 3).map((amenity, idx) => (
                                                    <span key={idx} className="badge badge-ghost badge-sm text-xs">{amenity}</span>
                                                ))}
                                                {r.amenities?.length > 3 && <span className="badge badge-ghost badge-sm text-xs">+{r.amenities.length - 3}</span>}
                                            </div>

                                            <div className="card-actions mt-auto">
                                                <Link to={`/rooms/${r._id}`} className="btn btn-primary w-full rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 group-hover:bg-primary-focus transition-all">
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center text-base-content/50">
                                    <div className="bg-base-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Search size={40} />
                                    </div>
                                    <h3 className="text-xl font-bold">No rooms found</h3>
                                    <p>Try searching for a different city or keyword.</p>
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
