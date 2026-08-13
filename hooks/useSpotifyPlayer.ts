/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';

export function useSpotifyPlayer() {
  const { data: session } = useSession();
  const [player, setPlayer] = useState<any>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  const token = (session as any)?.accessToken;

  useEffect(() => {
    if (!token) return;

    const setupPlayer = () => {
      if (!(window as any).Spotify) return;

      const spotifyPlayer = new (window as any).Spotify.Player({
        name: 'Find Your Playlist Web Player',
        getOAuthToken: (cb: any) => { cb(token); },
        volume: 0.8
      });

      setPlayer(spotifyPlayer);

      spotifyPlayer.addListener('initialization_error', ({ message }: any) => {
        console.error('Spotify SDK Initialization Error:', message);
      });
      spotifyPlayer.addListener('authentication_error', ({ message }: any) => {
        console.error('Spotify SDK Authentication Error:', message);
      });
      spotifyPlayer.addListener('account_error', ({ message }: any) => {
        console.error('Spotify SDK Account Error (Premium required):', message);
      });
      spotifyPlayer.addListener('playback_error', ({ message }: any) => {
        console.error('Spotify SDK Playback Error:', message);
      });

      spotifyPlayer.addListener('ready', ({ device_id }: any) => {
        console.log('Ready with Device ID', device_id);
        setDeviceId(device_id);

        // Transfer playback to this Web Player device
        fetch('https://api.spotify.com/v1/me/player', {
          method: 'PUT',
          body: JSON.stringify({ device_ids: [device_id], play: false }),
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }).catch(err => console.error('Error transferring playback:', err));
      });

      spotifyPlayer.addListener('not_ready', ({ device_id }: any) => {
        console.log('Device ID has gone offline', device_id);
        setDeviceId(null);
      });

      spotifyPlayer.addListener('player_state_changed', (state: any) => {
        if (!state) return;
        setIsPlaying(!state.paused);
        setCurrentTrack(state.track_window.current_track);
        setPosition(state.position);
        setDuration(state.duration);
      });

      spotifyPlayer.connect();
    };

    if ((window as any).Spotify) {
      setupPlayer();
    } else {
      (window as any).onSpotifyWebPlaybackSDKReady = setupPlayer;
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
  }, [token, player]);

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
    const token = (session as any)?.accessToken;
    if (!deviceId || !token) {
      console.log('Cannot play playlist: deviceId or accessToken missing', { deviceId, hasToken: !!token });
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
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Spotify play API status error:', res.status, errorText);
      }
    } catch (err) {
      console.error('Error playing playlist on Spotify:', err);
    }
  }, [deviceId, session]);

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
