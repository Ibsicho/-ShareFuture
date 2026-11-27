import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { DialogueCircle } from '../types';
import { Globe, ZoomIn, ZoomOut, Maximize2, Filter, RotateCcw } from 'lucide-react';

interface TopicFilterDefinition {
  id: string;
  label: string;
  matches: (circle: DialogueCircle) => boolean;
}

const MAP_TOPIC_FILTERS: TopicFilterDefinition[] = [
  {
    id: 'climate-justice',
    label: 'Climate Justice',
    matches: (c) =>
      /climate|eco|amazon|water|ecosystem|maritime solidarity|resource cooperation/i.test(
        `${c.topic} ${c.description}`
      ),
  },
  {
    id: 'ai-safety',
    label: 'AI Safety',
    matches: (c) =>
      /\bai\b|digital bill|autonomous weapons|tech governance/i.test(
        `${c.topic} ${c.description}`
      ),
  },
  {
    id: 'peace-diplomacy',
    label: 'Peace & Diplomacy',
    matches: (c) =>
      /diplomacy|ceasefire|peace|araara|competition|post-conflict|refugee/i.test(
        `${c.topic} ${c.description}`
      ),
  },
  {
    id: 'historical-healing',
    label: 'Historical Healing',
    matches: (c) =>
      /healing|reconciliation|restorative|indigenous|gadaa|truth/i.test(
        `${c.topic} ${c.description}`
      ),
  },
];

interface DialogueCirclesMapProps {
  circles: DialogueCircle[];
  selectedCircleId?: string | null;
  joinedCircleIds: string[];
  onSelectCircle: (circle: DialogueCircle) => void;
  onJoinCircle: (circleId: string) => void;
  onExportCalendar: (circle: DialogueCircle) => void;
}

export const DialogueCirclesMap: React.FC<DialogueCirclesMapProps> = ({
  circles,
  selectedCircleId,
  joinedCircleIds,
  onSelectCircle,
  onJoinCircle,
  onExportCalendar,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tf of MAP_TOPIC_FILTERS) {
      counts[tf.id] = circles.filter((c) => tf.matches(c)).length;
    }
    return counts;
  }, [circles]);

  const visibleCircles = useMemo(() => {
    if (selectedTopics.length === 0) return circles;
    return circles.filter((circle) =>
      selectedTopics.some((topicId) => {
        const def = MAP_TOPIC_FILTERS.find((tf) => tf.id === topicId);
        return def ? def.matches(circle) : false;
      })
    );
  }, [circles, selectedTopics]);

  const toggleTopicFilter = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy prior map instance if re-initializing
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [20, 10],
      zoom: 2.2,
      minZoom: 2,
      maxZoom: 16,
      zoomControl: false,
      worldCopyJump: true,
      attributionControl: true,
    });

    // CartoDB Voyager tiles (clean, beautiful, high-contrast, cartographic standard)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const activePopupCircleIdRef = useRef<string | null>(null);

  // Update Markers whenever circles or joined states change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    const validBounds: L.LatLngTuple[] = [];

    visibleCircles.forEach((circle) => {
      if (!circle.coordinates) return;

      const { lat, lng } = circle.coordinates;
      validBounds.push([lat, lng]);

      const isJoined = joinedCircleIds.includes(circle.id);
      const isSelected = selectedCircleId === circle.id;

      // Determine pin color and styling based on format & joined status
      let pinBg = '#0A2463'; // Navy default
      let pinRing = 'rgba(10, 36, 99, 0.2)';
      if (circle.format === 'online') {
        pinBg = '#1E6091'; // Blue
        pinRing = 'rgba(30, 96, 145, 0.25)';
      } else if (circle.format === 'hybrid') {
        pinBg = '#2D6A4F'; // Forest green
        pinRing = 'rgba(45, 106, 79, 0.25)';
      }

      const customHtml = `
        <div style="position: relative; width: 34px; height: 42px; cursor: pointer;">
          ${isSelected || isJoined ? `
            <div style="
              position: absolute;
              top: -4px;
              left: -4px;
              width: 42px;
              height: 42px;
              border-radius: 50%;
              background: ${pinRing};
              animation: pulse 2s infinite;
            "></div>
          ` : ''}
          <div style="
            position: absolute;
            top: 0;
            left: 0;
            width: 34px;
            height: 34px;
            border-radius: 50% 50% 50% 0;
            background: ${isJoined ? '#059669' : pinBg};
            transform: rotate(-45deg);
            box-shadow: 0 4px 10px rgba(0,0,0,0.3);
            border: 2px solid #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <span style="
              transform: rotate(45deg);
              color: #ffffff;
              font-family: sans-serif;
              font-size: 11px;
              font-weight: bold;
            ">${circle.membersCount}</span>
          </div>
          ${isJoined ? `
            <div style="
              position: absolute;
              top: -3px;
              right: -3px;
              background: #D4A017;
              color: #000;
              width: 14px;
              height: 14px;
              border-radius: 50%;
              border: 1.5px solid #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 9px;
              font-weight: bold;
            ">✓</div>
          ` : ''}
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-leaflet-pin',
        html: customHtml,
        iconSize: [34, 42],
        iconAnchor: [17, 42],
        popupAnchor: [0, -38]
      });

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

      // Circle Marker Tooltip on hover
      marker.bindTooltip(
        `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; font-weight: 600; color: #0a2463;">
          <div>${circle.name}</div>
          <div style="font-size: 10px; font-weight: normal; color: ${isJoined ? '#059669' : '#64748b'}; margin-top: 1px;">
            ${isJoined ? '✓ Member · Click to manage' : 'Click to view & Join'}
          </div>
        </div>`,
        { direction: 'top', offset: [0, -40] }
      );

      // Popup Content with Direct Join Button for faster interaction
      const popupHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 2px; min-width: 240px; max-width: 290px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
            <span style="
              font-size: 9px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.05em;
              padding: 2px 6px;
              border-radius: 9999px;
              background: ${circle.format === 'in-person' ? '#ecfdf5; color: #065f46;' : circle.format === 'online' ? '#eff6ff; color: #1e40af;' : '#f0fdf4; color: #166534;'}
            ">${circle.format}</span>
            <span style="font-size: 11px; color: #6b7280; font-weight: 600;">
              ${circle.membersCount}/${circle.maxMembers} Members
            </span>
          </div>

          <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: 700; color: #0a2463; line-height: 1.25;">
            ${circle.name}
          </h4>

          ${circle.indigenousSystem ? `
            <div style="font-size: 10px; font-weight: 700; color: #92400e; background: #fffbeb; padding: 2px 6px; border-radius: 4px; border: 1px solid #fde68a; margin-bottom: 5px; display: inline-flex; align-items: center; gap: 4px;">
              <span>✨ System: ${circle.indigenousSystem}</span>
            </div>
          ` : ''}

          <div style="font-size: 11px; color: #4b5563; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
            <span>📍 ${circle.city}, ${circle.country}</span>
          </div>

          <p style="margin: 0 0 8px 0; font-size: 11px; color: #6b7280; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
            ${circle.description}
          </p>

          <div style="background: #f8fafc; padding: 6px 8px; border-radius: 6px; border: 1px solid #e2e8f0; font-size: 10px; margin-bottom: 8px;">
            <div style="color: #0a2463; font-weight: 600; margin-bottom: 2px;">
              🗓️ ${circle.meetingTime}
            </div>
            <div style="color: #047857;">
              🎯 Focus: ${circle.topic}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 6px; margin-top: 6px;">
            <!-- DIRECT JOIN BUTTON FOR INSTANT INTERACTION -->
            <button id="map-btn-join-${circle.id}" style="
              width: 100%;
              background: ${isJoined ? '#059669' : '#0a2463'};
              color: #ffffff;
              border: 1px solid ${isJoined ? '#047857' : '#071946'};
              padding: 7px 10px;
              border-radius: 6px;
              font-size: 11px;
              font-weight: 700;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 6px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.15);
              transition: all 0.15s ease;
            ">
              ${isJoined ? '<span>✓ Joined Circle</span> <span style="font-size: 10px; font-weight: normal; opacity: 0.9;">(Click to Leave)</span>' : '<span>+ Join Circle</span> <span style="background: #d4a017; color: #0a2463; font-size: 9px; padding: 1px 5px; border-radius: 4px; font-weight: 800;">QUICK</span>'}
            </button>

            <!-- Secondary Actions -->
            <div style="display: flex; gap: 6px;">
              <button id="map-btn-select-${circle.id}" style="
                flex: 1;
                background: #f1f5f9;
                color: #0a2463;
                border: 1px solid #cbd5e1;
                padding: 6px 8px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
              ">
                ${isJoined ? 'Open Chat & Logs' : 'View Full Agenda'}
              </button>
              <button id="map-btn-cal-${circle.id}" title="Export .ics calendar" style="
                background: #f1f5f9;
                color: #0a2463;
                border: 1px solid #cbd5e1;
                padding: 6px 8px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
              ">
                📅 .ics
              </button>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      // Attach DOM events after popup opens
      marker.on('popupopen', () => {
        activePopupCircleIdRef.current = circle.id;
        const joinBtn = document.getElementById(`map-btn-join-${circle.id}`);
        const selectBtn = document.getElementById(`map-btn-select-${circle.id}`);
        const calBtn = document.getElementById(`map-btn-cal-${circle.id}`);

        if (joinBtn) {
          joinBtn.onclick = (e) => {
            e.stopPropagation();
            onJoinCircle(circle.id);
          };
        }
        if (selectBtn) {
          selectBtn.onclick = (e) => {
            e.stopPropagation();
            onSelectCircle(circle);
          };
        }
        if (calBtn) {
          calBtn.onclick = (e) => {
            e.stopPropagation();
            onExportCalendar(circle);
          };
        }
      });

      marker.on('popupclose', () => {
        if (activePopupCircleIdRef.current === circle.id) {
          activePopupCircleIdRef.current = null;
        }
      });

      markersRef.current[circle.id] = marker;
    });

    // If a popup was previously open (e.g. user clicked Join inside the popup), restore it
    if (activePopupCircleIdRef.current && markersRef.current[activePopupCircleIdRef.current]) {
      const openMarker = markersRef.current[activePopupCircleIdRef.current];
      setTimeout(() => {
        openMarker.openPopup();
      }, 50);
    } else if (selectedCircleId && markersRef.current[selectedCircleId]) {
      // If specific circle was selected, center and open popup
      const activeMarker = markersRef.current[selectedCircleId];
      map.setView(activeMarker.getLatLng(), 6, { animate: true });
      setTimeout(() => {
        activeMarker.openPopup();
      }, 300);
    }
    if (selectedTopics.length > 0 && validBounds.length > 0) {
      map.fitBounds(L.latLngBounds(validBounds), { padding: [45, 45], maxZoom: 6 });
    }
  }, [visibleCircles, joinedCircleIds, selectedCircleId, selectedTopics, onSelectCircle, onExportCalendar, onJoinCircle]);

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleFitAll = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const coords: L.LatLngTuple[] = visibleCircles
      .filter(c => c.coordinates)
      .map(c => [c.coordinates!.lat, c.coordinates!.lng]);

    if (coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 8 });
    }
  };

  const visibleWithCoordsCount = visibleCircles.filter(c => c.coordinates).length;
  const totalWithCoordsCount = circles.filter(c => c.coordinates).length;

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-gray-300 shadow-sm bg-white">
      {/* Interactive Topic Filter Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#0A2463] text-white flex items-center justify-center shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#D4A017]" />
          </div>
          <div>
            <div className="text-xs font-sans font-bold text-[#0A2463] flex items-center gap-2">
              <span>Map Topic Filters</span>
              <span className="text-[11px] font-semibold text-[#1E6091] tabular-nums">
                {visibleWithCoordsCount} of {totalWithCoordsCount} visible
              </span>
            </div>
            <p className="text-[11px] text-[#6C757D] font-sans">
              Toggle one or more dialogue topics to isolate hubs on the map
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter Dialogue Circles map by topic">
          <button
            type="button"
            onClick={() => setSelectedTopics([])}
            aria-pressed={selectedTopics.length === 0}
            className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedTopics.length === 0
                ? 'bg-[#0A2463] text-white shadow-2xs'
                : 'bg-[#F5F6F8] text-[#1E2530] hover:bg-gray-200 border border-gray-200'
            }`}
          >
            All Topics ({circles.length})
          </button>

          {MAP_TOPIC_FILTERS.map((tf) => {
            const isActive = selectedTopics.includes(tf.id);
            const count = topicCounts[tf.id] || 0;
            return (
              <button
                key={tf.id}
                type="button"
                onClick={() => toggleTopicFilter(tf.id)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 border ${
                  isActive
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F] shadow-2xs'
                    : 'bg-white text-[#1E2530] border-gray-200 hover:border-[#1E6091] hover:bg-blue-50/40'
                }`}
              >
                <span>{tf.label}</span>
                <span className={`tabular-nums text-[11px] ${isActive ? 'text-emerald-100' : 'text-[#6C757D]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}

          {selectedTopics.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              title="Reset topic filters"
              className="px-2.5 py-1.5 rounded-lg text-xs font-sans font-semibold text-[#6C757D] hover:text-[#0A2463] hover:bg-gray-100 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Map Canvas Area */}
      <div className="relative bg-gray-100">
        {/* Map Canvas Container */}
        <div 
          ref={mapContainerRef} 
          className="w-full h-[460px] sm:h-[500px] z-10"
          style={{ background: '#E5E9EE' }}
        />

        {/* Empty State Overlay if filter yields no hubs */}
        {visibleWithCoordsCount === 0 && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/80 backdrop-blur-xs p-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-md text-center max-w-sm">
              <p className="text-sm font-serif font-bold text-[#0A2463]">
                No Dialogue Circles match the selected topic filters
              </p>
              <p className="text-xs text-[#6C757D] font-sans mt-1">
                Try toggling additional topics or resetting to view all hubs.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTopics([])}
                className="mt-3 px-4 py-1.5 rounded-lg bg-[#0A2463] text-white text-xs font-semibold hover:bg-[#1E6091] transition-colors"
              >
                Show All Topics
              </button>
            </div>
          </div>
        )}

        {/* Floating Header Overlay */}
        <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-gray-200 shadow-md flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0A2463] text-white flex items-center justify-center">
            <Globe className="w-4 h-4 text-[#D4A017]" />
          </div>
          <div>
            <div className="text-xs font-sans font-bold text-[#0A2463] flex items-center gap-1.5">
              <span>Global Dialogue Circle Network</span>
            </div>
            <p className="text-[11px] text-gray-500 font-sans tabular-nums">
              {visibleWithCoordsCount} active verified geographic hubs
              {selectedTopics.length > 0 ? ' (filtered)' : ''}
            </p>
          </div>
        </div>

        {/* Map Custom Controls (Top Right) */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 shadow-md">
          <button
            onClick={handleZoomIn}
            title="Zoom In"
            className="w-9 h-9 bg-white hover:bg-gray-50 text-[#0A2463] font-bold rounded-lg border border-gray-200 flex items-center justify-center transition-colors active:scale-95"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            title="Zoom Out"
            className="w-9 h-9 bg-white hover:bg-gray-50 text-[#0A2463] font-bold rounded-lg border border-gray-200 flex items-center justify-center transition-colors active:scale-95"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleFitAll}
            title="Fit Visible Circles Globally"
            className="w-9 h-9 bg-white hover:bg-gray-50 text-[#0A2463] font-bold rounded-lg border border-gray-200 flex items-center justify-center transition-colors active:scale-95"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Map Legend Overlay (Bottom Left) */}
        <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-gray-200 shadow-sm flex flex-wrap items-center gap-3 text-[11px] font-sans">
          <div className="flex items-center gap-1.5 text-gray-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0A2463]"></span>
            <span>In-Person</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F]"></span>
            <span>Hybrid Hub</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E6091]"></span>
            <span>Online / Global</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            <span>✓ Joined</span>
          </div>
        </div>
      </div>
    </div>
  );
};
