import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: {
    name: string;
    images: { url: string }[];
  };
}

export interface SpotifyPlayerState {
  paused: boolean;
  position: number;
  duration: number;
  track_window: {
    current_track: SpotifyTrack;
  };
}

export interface SpotifyPlayerInstance {
  addListener: (event: string, callback: (data: unknown) => void) => void;
  connect: () => Promise<boolean>;
  disconnect: () => void;
  togglePlay: () => Promise<void>;
  nextTrack: () => Promise<void>;
  previousTrack: () => Promise<void>;
  seek: (positionMs: number) => Promise<void>;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Spotify?: any;
    onSpotifyWebPlaybackSDKReady?: () => void;
  }
}

export function useSpotifyPlayer() {
  const { data: session } = useSession();
  const [player, setPlayer] = useState<SpotifyPlayerInstance | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<SpotifyTrack | null>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  const accessToken = (session as { accessToken?: string })?.accessToken;

  useEffect(() => {
    if (!accessToken) return;

    const setupPlayer = () => {
      if (!window.Spotify) return;

      const spotifyPlayer: SpotifyPlayerInstance = new window.Spotify.Player({
        name: 'Find Your Playlist Web Player',
        getOAuthToken: (cb: (token: string) => void) => { cb(accessToken); },
        volume: 0.8
      });

      setPlayer(spotifyPlayer);

      spotifyPlayer.addListener('initialization_error', (data: unknown) => {
        const err = data as { message: string };
        console.error('Spotify SDK Initialization Error:', err.message);
      });
      spotifyPlayer.addListener('authentication_error', (data: unknown) => {
        const err = data as { message: string };
        console.error('Spotify SDK Authentication Error:', err.message);
      });
      spotifyPlayer.addListener('account_error', (data: unknown) => {
        const err = data as { message: string };
        console.error('Spotify SDK Account Error (Premium required):', err.message);
      });
      spotifyPlayer.addListener('playback_error', (data: unknown) => {
        const err = data as { message: string };
        console.error('Spotify SDK Playback Error:', err.message);
      });

      spotifyPlayer.addListener('ready', (data: unknown) => {
        const readyData = data as { device_id: string };
        console.log('Ready with Device ID', readyData.device_id);
        setDeviceId(readyData.device_id);

        fetch('https://api.spotify.com/v1/me/player', {
          method: 'PUT',
          body: JSON.stringify({ device_ids: [readyData.device_id], play: false }),
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          }
        }).catch(err => console.error('Error transferring playback:', err));
      });

      spotifyPlayer.addListener('not_ready', (data: unknown) => {
        const notReadyData = data as { device_id: string };
        console.log('Device ID has gone offline', notReadyData.device_id);
        setDeviceId(null);
      });

      spotifyPlayer.addListener('player_state_changed', (data: unknown) => {
        const state = data as SpotifyPlayerState | null;
        if (!state) return;
        setIsPlaying(!state.paused);
        setCurrentTrack(state.track_window.current_track);
        setPosition(state.position);
        setDuration(state.duration);
      });

      spotifyPlayer.connect();
    };

    if (window.Spotify) {
      setupPlayer();
    } else {
      window.onSpotifyWebPlaybackSDKReady = setupPlayer;
      if (!document.getElementById("spotify-player-sdk")) {
        const script = document.createElement("script");
        script.id = "spotify-player-sdk";
        script.src = "https://sdk.scdn.co/spotify-player.js";
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      if (player) {
        player.disconnect();
      }
    };
  }, [accessToken, player]);

  const togglePlay = useCallback(() => {
    if (player) {
      player.togglePlay();
    }
  }, [player]);

  const nextTrack = useCallback(() => {
    if (player) {
      player.nextTrack();
    }
  }, [player]);

  const previousTrack = useCallback(() => {
    if (player) {
      player.previousTrack();
    }
  }, [player]);

  const seek = useCallback((positionMs: number) => {
    if (player) {
      player.seek(positionMs);
    }
  }, [player]);

  const playPlaylist = useCallback(async (spotifyUri: string) => {
    if (!deviceId || !accessToken) {
      console.log('Cannot play playlist: deviceId or accessToken missing', { deviceId, hasToken: !!accessToken });
      return;
    }

    let uri = spotifyUri;
    if (uri.startsWith('http://') || uri.startsWith('https://')) {
      const match = uri.match(/playlist\/([a-zA-Z0-9]+)/);
      if (match && match[1]) {
        uri = `spotify:playlist:${match[1]}`;
      }
    }
    
    try {
      const res = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
        method: 'PUT',
        body: JSON.stringify({ context_uri: uri }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        }
      });
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Spotify play API status error:', res.status, errorText);
      }
    } catch (err) {
      console.error('Error playing playlist on Spotify:', err);
    }
  }, [deviceId, accessToken]);

  return {
    player,
    deviceId,
    isPlaying,
    currentTrack,
    position,
    duration,
    togglePlay,
    nextTrack,
    previousTrack,
    seek,
    playPlaylist,
    isActive: !!player && !!deviceId
  };
}
