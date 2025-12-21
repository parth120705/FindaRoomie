import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Link } from 'react-router-dom';

// Fix for default marker icon missing in Leaflet with Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map center updates
function ChangeView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
}

const MapComponent = ({ rooms, center: externalCenter }) => {
    // Default center (India)
    const defaultCenter = [20.5937, 78.9629];

    // Determine center: external prop > calculated from rooms > default
    let mapCenter = defaultCenter;
    let zoom = 5;

    if (externalCenter) {
        mapCenter = externalCenter;
        zoom = 12; // Closer zoom for specific location
    } else if (rooms.length > 0 && rooms[0].location?.coordinates?.latitude) {
        mapCenter = [rooms[0].location.coordinates.latitude, rooms[0].location.coordinates.longitude];
        zoom = 10;
    }

    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200 z-0">
            <MapContainer
                center={mapCenter}
                zoom={zoom}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%' }}
            >
                <ChangeView center={mapCenter} zoom={zoom} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MarkerClusterGroup chunkedLoading>
                    {rooms.map((room) => (
                        room.location?.coordinates?.latitude && (
                            <Marker
                                key={room._id}
                                position={[room.location.coordinates.latitude, room.location.coordinates.longitude]}
                            >
                                <Popup>
                                    <div className="min-w-[150px]">
                                        <h3 className="font-bold text-sm mb-1">{room.title}</h3>
                                        <p className="text-xs text-gray-600 mb-2 truncate">{room.location.address}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-primary">₹{room.rent.amount}</span>
                                            <Link
                                                to={`/rooms/${room._id}`}
                                                className="text-xs bg-primary text-white px-2 py-1 rounded hover:bg-primary-focus"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        )
                    ))}
                </MarkerClusterGroup>
            </MapContainer>
        </div>
    );
};

export default MapComponent;
