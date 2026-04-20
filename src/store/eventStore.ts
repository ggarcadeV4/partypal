/**
 * Event Store (Zustand)
 * =====================
 * Manages saved/bookmarked events, feed filter state, and event attendance.
 */

import { create } from 'zustand';
import { ApiEvent } from '../services/eventApi';

export type FeedFilter = 'all' | 'trending' | 'nearest' | 'hottest' | 'campus' | 'bars';
export type AttendanceStatus = 'going' | 'interested' | null;

interface EventStore {
  // Saved events
  savedEvents: ApiEvent[];
  saveEvent: (event: ApiEvent) => void;
  unsaveEvent: (eventId: string) => void;
  isSaved: (eventId: string) => boolean;

  // Feed filter
  activeFilter: FeedFilter;
  setFilter: (filter: FeedFilter) => void;

  // Attendance
  attendance: Record<string, AttendanceStatus>;
  setAttendance: (eventId: string, status: AttendanceStatus) => void;
  getAttendance: (eventId: string) => AttendanceStatus;
}

export const useEventStore = create<EventStore>((set, get) => ({
  savedEvents: [],

  saveEvent: (event) =>
    set((state) => {
      if (state.savedEvents.find((e) => e.id === event.id)) return state;
      return { savedEvents: [...state.savedEvents, event] };
    }),

  unsaveEvent: (eventId) =>
    set((state) => ({
      savedEvents: state.savedEvents.filter((e) => e.id !== eventId),
    })),

  isSaved: (eventId) => get().savedEvents.some((e) => e.id === eventId),

  activeFilter: 'all',
  setFilter: (filter) => set({ activeFilter: filter }),

  // Attendance
  attendance: {},
  setAttendance: (eventId, status) =>
    set((state) => ({
      attendance: { ...state.attendance, [eventId]: status },
    })),
  getAttendance: (eventId) => get().attendance[eventId] || null,
}));
