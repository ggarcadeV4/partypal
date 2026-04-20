import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { fetchNearbyEvents, ApiEvent } from '../services/eventApi';

export default function MapContent() {
  const router = useRouter();
  const [events, setEvents] = useState<ApiEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<ApiEvent | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    fetchNearbyEvents().then((data) => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  // Inject Leaflet CSS + JS and initialize the map
  useEffect(() => {
    if (loading || typeof document === 'undefined') return;

    // Add Leaflet CSS
    const linkEl = document.createElement('link');
    linkEl.rel = 'stylesheet';
    linkEl.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(linkEl);

    // Add Leaflet JS
    const scriptEl = document.createElement('script');
    scriptEl.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    scriptEl.onload = () => {
      initMap();
    };
    document.head.appendChild(scriptEl);

    return () => {
      // Cleanup
      try {
        document.head.removeChild(linkEl);
        document.head.removeChild(scriptEl);
      } catch (e) {}
    };
  }, [loading, events]);

  const initMap = () => {
    const L = (window as any).L;
    if (!L) return;

    // Remove existing map if any
    const container = document.getElementById('party-map');
    if (!container) return;
    container.innerHTML = '';

    // ASU Tempe campus center
    const map = L.map('party-map').setView([33.4242, -111.9281], 14);

    // Dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    // Add markers for each event
    events.forEach((event) => {
      const vibeColor = event.vibeScore >= 4 ? '#ff4d6a' : event.vibeScore >= 2 ? '#ffa726' : '#00d4ff';
      const size = event.trending ? 16 : 12;

      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          width: ${size}px;
          height: ${size}px;
          background: ${vibeColor};
          border-radius: 50%;
          border: 2px solid #fff;
          box-shadow: 0 0 ${event.trending ? '12' : '6'}px ${vibeColor}88;
          cursor: pointer;
        "></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([event.latitude, event.longitude], { icon }).addTo(map);

      marker.on('click', () => {
        setSelectedEvent(event);
      });

      // Tooltip on hover
      marker.bindTooltip(event.title, {
        className: 'dark-tooltip',
        direction: 'top',
        offset: [0, -10],
      });
    });

    // Add custom tooltip styles
    const tooltipStyle = document.createElement('style');
    tooltipStyle.textContent = `
      .dark-tooltip {
        background: #14141f !important;
        color: #fff !important;
        border: 1px solid #1f1f33 !important;
        border-radius: 8px !important;
        padding: 6px 10px !important;
        font-size: 12px !important;
        font-weight: 600 !important;
        box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
      }
      .dark-tooltip::before {
        border-top-color: #1f1f33 !important;
      }
      .leaflet-popup-close-button { display: none !important; }
      .custom-marker { background: transparent !important; border: none !important; }
    `;
    document.head.appendChild(tooltipStyle);

    setMapReady(true);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#00d4ff" />
        <Text style={styles.loadingText}>Loading map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map container */}
      <div
        id="party-map"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      {/* Event count badge */}
      <View style={styles.mapBadge}>
        <Text style={styles.mapBadgeText}>
          📍 {events.length} events nearby
        </Text>
      </View>

      {/* Selected event card */}
      {selectedEvent && (
        <View style={styles.eventPopup}>
          <Pressable
            style={styles.popupClose}
            onPress={() => setSelectedEvent(null)}
          >
            <Text style={styles.popupCloseText}>✕</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.popupContent,
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => router.push(`/event?id=${selectedEvent.id}`)}
          >
            {selectedEvent.trending && (
              <View style={styles.popupTrending}>
                <Text style={styles.popupTrendingText}>🔥 TRENDING</Text>
              </View>
            )}
            <Text style={styles.popupTitle}>{selectedEvent.title}</Text>
            <Text style={styles.popupLocation}>
              📍 {selectedEvent.location}
            </Text>
            <View style={styles.popupMeta}>
              <Text style={styles.popupDistance}>{selectedEvent.distance}</Text>
              <Text style={styles.popupDot}>•</Text>
              <Text style={styles.popupPosts}>
                {selectedEvent.postCount} posts
              </Text>
              <Text style={styles.popupDot}>•</Text>
              <Text style={styles.popupVibe}>{selectedEvent.vibe}</Text>
            </View>
            <Text style={styles.popupHint}>Tap to view details →</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#777',
    fontSize: 14,
    marginTop: 12,
  },
  // Map badge
  mapBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#14141fdd',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#1f1f33',
    zIndex: 10,
  },
  mapBadgeText: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: '700',
  },
  // Event popup
  eventPopup: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  popupClose: {
    alignSelf: 'flex-end',
    backgroundColor: '#14141fdd',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  popupCloseText: {
    color: '#888',
    fontSize: 14,
  },
  popupContent: {
    backgroundColor: '#14141fee',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  popupTrending: {
    backgroundColor: '#ff4d6a',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  popupTrendingText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  popupTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  popupLocation: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 10,
  },
  popupMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  popupDistance: {
    color: '#00d4ff',
    fontSize: 13,
    fontWeight: '600',
  },
  popupDot: {
    color: '#444',
    marginHorizontal: 6,
  },
  popupPosts: {
    color: '#bbb',
    fontSize: 13,
  },
  popupVibe: {
    fontSize: 14,
  },
  popupHint: {
    color: '#555',
    fontSize: 12,
  },
});
