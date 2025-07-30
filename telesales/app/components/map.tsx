/*Since the map was loaded on client side,
we need to make this component client rendered as well*/
"use client";

import { GoogleMap, Marker, InfoWindow } from "@react-google-maps/api";
import { useState } from "react";

// Custom map styles for beautiful appearance
const mapStyles = [
  {
    featureType: "all",
    elementType: "geometry.fill",
    stylers: [
      {
        weight: "2.00",
      },
    ],
  },
  {
    featureType: "all",
    elementType: "geometry.stroke",
    stylers: [
      {
        color: "#9c9c9c",
      },
    ],
  },
  {
    featureType: "all",
    elementType: "labels.text",
    stylers: [
      {
        visibility: "on",
      },
    ],
  },
  {
    featureType: "landscape",
    elementType: "all",
    stylers: [
      {
        color: "#f2f2f2",
      },
    ],
  },
  {
    featureType: "landscape",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#ffffff",
      },
    ],
  },
  {
    featureType: "landscape.man_made",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#ffffff",
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "all",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "all",
    stylers: [
      {
        saturation: -100,
      },
      {
        lightness: 45,
      },
    ],
  },
  {
    featureType: "road",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#eeeeee",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#7b7b7b",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#ffffff",
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "all",
    stylers: [
      {
        visibility: "simplified",
      },
    ],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.icon",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "transit",
    elementType: "all",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "all",
    stylers: [
      {
        color: "#46bcec",
      },
      {
        visibility: "on",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "geometry.fill",
    stylers: [
      {
        color: "#c8d7d4",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#070707",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "labels.text.stroke",
    stylers: [
      {
        color: "#ffffff",
      },
    ],
  },
];

// Beautiful container styling
const mapContainerStyle = {
  width: "100%",
  height: "100vh",
  borderRadius: "20px",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  border: "3px solid #f1f5f9",
  overflow: "hidden",
};

// Bangkok coordinates (Grand Palace area)
const bangkokCenter = {
  lat: 13.7563,
  lng: 100.5018,
};

// Map zoom level
const defaultMapZoom = 12;

// Enhanced map options
const mapOptions = {
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
  tilt: 0,
  gestureHandling: "auto",
  mapTypeId: "roadmap",
  styles: mapStyles,
  zoomControlOptions: {
    position: 7, // TOP_RIGHT
  },
  fullscreenControlOptions: {
    position: 6, // TOP_LEFT
  },
};

// Bangkok marker data
const bangkokMarker = {
  id: 1,
  position: { lat: 13.7563, lng: 100.5018 },
  title: "กรุงเทพมหานคร",
  description: "เมืองหลวงของประเทศไทย",
  details:
    "กรุงเทพมหานคร เป็นเมืองหลวงและเมืองที่ใหญ่ที่สุดของประเทศไทย มีประชากรมากกว่า 8 ล้านคน",
};

// Custom marker icon
const customMarkerIcon = {
  url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 24 24' fill='%23EF4444'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E",
  scaledSize: { width: 40, height: 40 } as google.maps.Size,
  anchor: { x: 20, y: 40 } as google.maps.Point,
};

const MapComponent = () => {
  const [selectedMarker, setSelectedMarker] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleMarkerClick = () => {
    setSelectedMarker(true);
  };

  const handleInfoWindowClose = () => {
    setSelectedMarker(false);
  };

  // Function to open location in Google Maps
  const openInGoogleMaps = () => {
    const { lat, lng } = bangkokMarker.position;
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${bangkokMarker.title}`;
    window.open(url, "_blank");
  };

  // Function to open directions in Google Maps
  const openDirections = () => {
    const { lat, lng } = bangkokMarker.position;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${bangkokMarker.title}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        {/* <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🗺️ แผนที่กรุงเทพมหานคร
          </h1>
          <p className="text-gray-600 text-lg">สำรวจเมืองหลวงของประเทศไทย</p>
        </div> */}

        {/* Map Container */}
        <div className="relative">
          {/* Loading indicator */}
          {!mapLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-20 z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-gray-600">กำลังโหลดแผนที่...</p>
              </div>
            </div>
          )}

          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={bangkokCenter}
            zoom={defaultMapZoom}
            options={mapOptions}
            onLoad={() => setMapLoaded(true)}
          >
            {/* Bangkok Marker */}
            <Marker
              position={bangkokMarker.position}
              title={bangkokMarker.title}
              onClick={handleMarkerClick}
              icon={customMarkerIcon}
            />

            {/* Info Window */}
            {selectedMarker && (
              <InfoWindow
                position={bangkokMarker.position}
                onCloseClick={handleInfoWindowClose}
                options={{
                  pixelOffset: new google.maps.Size(0, -40),
                  maxWidth: 320,
                }}
              >
                <div className="p-4 max-w-sm">
                  <div className="flex items-center mb-3">
                    <div className="text-2xl mr-3">🏛️</div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {bangkokMarker.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-3">
                    {bangkokMarker.description}
                  </p>
                  <p className="text-sm text-gray-500 mb-3">
                    {bangkokMarker.details}
                  </p>
                  <div className="flex items-center text-sm text-blue-600 mb-4">
                    <span className="mr-2">📍</span>
                    <span>
                      {bangkokMarker.position.lat.toFixed(4)},{" "}
                      {bangkokMarker.position.lng.toFixed(4)}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={openInGoogleMaps}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <span>🗺️</span>
                      เปิดใน Google Maps
                    </button>
                    <button
                      onClick={openDirections}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <span>🧭</span>
                      นำทาง
                    </button>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl mb-3">🌆</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              เมืองมหานคร
            </h3>
            <p className="text-gray-600 text-sm">
              กรุงเทพฯ เป็นศูนย์กลางทางเศรษฐกิจและการเมืองของประเทศไทย
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl mb-3">👥</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              ประชากร
            </h3>
            <p className="text-gray-600 text-sm">
              มีประชากรมากกว่า 8 ล้านคน ในพื้นที่มหานคร
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="text-3xl mb-3">🏛️</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              สถานที่สำคัญ
            </h3>
            <p className="text-gray-600 text-sm">
              พระบรมมหาราชวัง วัดพระแก้ว และสถานที่ท่องเที่ยวมากมาย
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export { MapComponent };
