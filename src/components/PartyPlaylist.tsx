import React from 'react';
import { StyleSheet, Text, View, Pressable, Linking } from 'react-native';

interface Props {
  tags?: string[];
  vibeScore: number;
}

interface PlaylistSuggestion {
  emoji: string;
  genre: string;
  artists: string[];
  spotifySearch: string;
  color: string;
}

const TAG_PLAYLISTS: Record<string, PlaylistSuggestion> = {
  'Greek Life': {
    emoji: '🎶',
    genre: 'Frat Party Anthems',
    artists: ['Kendrick Lamar', 'Travis Scott', 'Doja Cat'],
    spotifySearch: 'frat party anthems 2025',
    color: '#1DB954',
  },
  'DJ': {
    emoji: '🎧',
    genre: 'EDM / House',
    artists: ['Fisher', 'Dom Dolla', 'Fred Again..'],
    spotifySearch: 'house party edm 2025',
    color: '#e040fb',
  },
  'Bar Scene': {
    emoji: '🍸',
    genre: 'Indie & Alt',
    artists: ['The 1975', 'Tame Impala', 'Dominic Fike'],
    spotifySearch: 'bar vibes indie chill',
    color: '#ffa726',
  },
  'Rooftop': {
    emoji: '🌃',
    genre: 'Deep House / Lounge',
    artists: ['Rüfüs Du Sol', 'Lane 8', 'Ben Böhmer'],
    spotifySearch: 'rooftop lounge deep house',
    color: '#64b5f6',
  },
  'Block Party': {
    emoji: '🎤',
    genre: 'Hip-Hop / Pop',
    artists: ['Drake', 'SZA', 'Tyler, the Creator'],
    spotifySearch: 'block party hip hop 2025',
    color: '#ff4d6a',
  },
  'Karaoke': {
    emoji: '🎙️',
    genre: 'Karaoke Classics',
    artists: ['Journey', 'Queen', 'Whitney Houston'],
    spotifySearch: 'karaoke classics sing along',
    color: '#ffd54f',
  },
  'Live Music': {
    emoji: '🎸',
    genre: 'Live & Acoustic',
    artists: ['Hozier', 'Noah Kahan', 'Lumineers'],
    spotifySearch: 'live acoustic indie folk',
    color: '#66bb6a',
  },
  'Cars': {
    emoji: '🏎️',
    genre: 'Car Meet Bangers',
    artists: ['Pop Smoke', 'Night Lovell', 'Phonk'],
    spotifySearch: 'car meet phonk drift 2025',
    color: '#ff4d6a',
  },
  'Car Meet': {
    emoji: '🔊',
    genre: 'Bass & Phonk',
    artists: ['DVRST', 'Kordhell', 'INFRACTION'],
    spotifySearch: 'phonk bass car meet',
    color: '#e040fb',
  },
  'Car Show': {
    emoji: '☕',
    genre: 'Chill Drive',
    artists: ['The Weeknd', 'Daft Punk', 'Kavinsky'],
    spotifySearch: 'synthwave driving night',
    color: '#ffa726',
  },
  'Bikes': {
    emoji: '🚴',
    genre: 'Ride Vibes',
    artists: ['Flume', 'ODESZA', 'Tycho'],
    spotifySearch: 'cycling electronic chill',
    color: '#00d4ff',
  },
  'Motorcycles': {
    emoji: '🏍️',
    genre: 'Highway Rock',
    artists: ['AC/DC', 'Metallica', 'Foo Fighters'],
    spotifySearch: 'motorcycle highway rock riding',
    color: '#ff4d6a',
  },
};

function getDefaultPlaylist(vibeScore: number): PlaylistSuggestion {
  if (vibeScore >= 4) {
    return {
      emoji: '🔥',
      genre: 'High Energy Party',
      artists: ['Skrillex', 'Playboi Carti', 'Lil Uzi Vert'],
      spotifySearch: 'hype party bangers 2025',
      color: '#ff4d6a',
    };
  }
  return {
    emoji: '🎵',
    genre: 'Chill Vibes',
    artists: ['Frank Ocean', 'Steve Lacy', 'Daniel Caesar'],
    spotifySearch: 'chill vibes r&b 2025',
    color: '#00d4ff',
  };
}

export default function PartyPlaylist({ tags = [], vibeScore }: Props) {
  let playlist: PlaylistSuggestion | null = null;
  for (const tag of tags) {
    if (TAG_PLAYLISTS[tag]) {
      playlist = TAG_PLAYLISTS[tag];
      break;
    }
  }
  if (!playlist) playlist = getDefaultPlaylist(vibeScore);

  const openSpotify = () => {
    const url = `https://open.spotify.com/search/${encodeURIComponent(playlist!.spotifySearch)}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎵 Vibe Playlist</Text>
        <Pressable style={styles.spotifyBtn} onPress={openSpotify}>
          <Text style={styles.spotifyBtnText}>🎧 Open Spotify</Text>
        </Pressable>
      </View>

      <View style={[styles.genreCard, { borderColor: playlist.color + '44' }]}>
        <Text style={styles.genreEmoji}>{playlist.emoji}</Text>
        <View style={styles.genreInfo}>
          <Text style={[styles.genreLabel, { color: playlist.color }]}>
            {playlist.genre}
          </Text>
          <Text style={styles.genreArtists}>
            {playlist.artists.join(' • ')}
          </Text>
        </View>
      </View>

      <View style={styles.tagRow}>
        <Text style={styles.tagLabel}>Matched from event vibe</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  spotifyBtn: {
    backgroundColor: '#1DB95418',
    borderWidth: 1,
    borderColor: '#1DB95444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  spotifyBtnText: {
    color: '#1DB954',
    fontSize: 12,
    fontWeight: '700',
  },
  genreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d0d18',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    gap: 14,
    marginBottom: 8,
  },
  genreEmoji: {
    fontSize: 32,
  },
  genreInfo: {
    flex: 1,
  },
  genreLabel: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  genreArtists: {
    color: '#888',
    fontSize: 12,
  },
  tagRow: {
    alignItems: 'center',
  },
  tagLabel: {
    color: '#444',
    fontSize: 11,
    fontStyle: 'italic',
  },
});
