'use client';

import { useState, useEffect } from 'react';

type State = 'red' | 'purple' | 'green';
type Mode = 'solid' | 'ring' | 'flash';

interface DeviceState {
  state: State;
  show_middle_finger?: boolean;
  show_text?: boolean;
  mode?: Mode;
}

export default function Home() {
  const [state, setState] = useState<State>('green');
  const [mode, setMode] = useState<Mode>('solid');
  const [showMiddleFinger, setShowMiddleFinger] = useState(false);
  const [showText, setShowText] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);

  // Fetch current state on mount
  useEffect(() => {
    fetchCurrentState();
    fetchCurrentConfig();
  }, []);

  const fetchCurrentState = async () => {
    console.log('🔵 [CLIENT] Fetching current state from /api/state');
    try {
      const res = await fetch('/api/state');
      console.log('🔵 [CLIENT] Response status:', res.status);
      if (res.ok) {
        const data: DeviceState = await res.json();
        console.log('🔵 [CLIENT] Received state data:', data);
        setState(data.state);
        setShowMiddleFinger(data.show_middle_finger || false);
        setShowText(data.show_text || false);
        setConnected(true);
        setError(null);
      } else {
        const errorData = await res.json();
        console.error('🔴 [CLIENT] Error response:', errorData);
        setError(errorData.error || 'Failed to fetch state');
      }
    } catch (err) {
      console.error('🔴 [CLIENT] Fetch error:', err);
      setError('Failed to connect to device');
      setConnected(false);
    }
  };

  const fetchCurrentConfig = async () => {
    console.log('🔵 [CLIENT] Fetching current config from /api/config');
    try {
      const res = await fetch('/api/config');
      console.log('🔵 [CLIENT] Config response status:', res.status);
      if (res.ok) {
        const data = await res.json();
        console.log('🔵 [CLIENT] Received config data:', data);
        setMode(data.mode);
      } else {
        const errorData = await res.json();
        console.error('🔴 [CLIENT] Config error:', errorData);
      }
    } catch (err) {
      console.error('🔴 [CLIENT] Config fetch error:', err);
    }
  };

  const updateState = async (newState: State) => {
    const payload = {
      state: newState,
      show_middle_finger: newState === 'red' ? showMiddleFinger : undefined,
      show_text: newState === 'red' ? showText : undefined,
    };
    console.log('🔵 [CLIENT] Updating state:', payload);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log('🔵 [CLIENT] Update state response status:', res.status);
      if (res.ok) {
        const data: DeviceState = await res.json();
        console.log('🔵 [CLIENT] State updated successfully:', data);
        setState(data.state);
        setConnected(true);
      } else {
        const errorData = await res.json();
        console.error('🔴 [CLIENT] Update state error:', errorData);
        setError(errorData.error || 'Failed to update state');
      }
    } catch (err) {
      console.error('🔴 [CLIENT] Update state fetch error:', err);
      setError('Failed to connect to device');
      setConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const updateMode = async (newMode: Mode) => {
    console.log('🔵 [CLIENT] Updating mode:', newMode);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: newMode }),
      });

      console.log('🔵 [CLIENT] Update mode response status:', res.status);
      if (res.ok) {
        const data = await res.json();
        console.log('🔵 [CLIENT] Mode updated successfully:', data);
        setMode(data.mode);
        setConnected(true);
      } else {
        const errorData = await res.json();
        console.error('🔴 [CLIENT] Update mode error:', errorData);
        setError(errorData.error || 'Failed to update mode');
      }
    } catch (err) {
      console.error('🔴 [CLIENT] Update mode fetch error:', err);
      setError('Failed to connect to device');
      setConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const toggleSpecialOption = async (option: 'middle_finger' | 'text') => {
    if (state !== 'red') return;

    const newShowMiddleFinger = option === 'middle_finger' ? !showMiddleFinger : showMiddleFinger;
    const newShowText = option === 'text' ? !showText : showText;

    const payload = {
      state: 'red',
      show_middle_finger: newShowMiddleFinger,
      show_text: newShowText,
    };
    console.log('🔵 [CLIENT] Toggling special option:', option, payload);

    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log('🔵 [CLIENT] Toggle option response status:', res.status);
      if (res.ok) {
        const data: DeviceState = await res.json();
        console.log('🔵 [CLIENT] Special option updated:', data);
        setShowMiddleFinger(data.show_middle_finger || false);
        setShowText(data.show_text || false);
        setConnected(true);
      } else {
        const errorData = await res.json();
        console.error('🔴 [CLIENT] Toggle option error:', errorData);
        setError(errorData.error || 'Failed to update options');
      }
    } catch (err) {
      console.error('🔴 [CLIENT] Toggle option fetch error:', err);
      setError('Failed to connect to device');
      setConnected(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5dc] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-2 pixel-text text-black">
            BASIE'S STATUS CONTROLLER
          </h1>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className={`w-3 h-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm font-mono">
              {connected ? 'CONNECTED' : 'DISCONNECTED'}
            </span>
          </div>
        </header>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border-4 border-red-500 p-4 mb-6 pixel-border">
            <p className="text-red-700 font-mono font-bold">ERROR: {error}</p>
          </div>
        )}

        {/* State Selection */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 pixel-text">DOOR STATUS</h2>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => updateState('red')}
              disabled={loading}
              className={`p-8 border-4 pixel-border transition-all ${
                state === 'red'
                  ? 'bg-red-500 border-red-700 scale-105'
                  : 'bg-red-300 border-red-500 hover:bg-red-400'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-4xl mb-2">🚫</div>
              <div className="font-bold text-xl pixel-text text-white">DO NOT ENTER</div>
            </button>

            <button
              onClick={() => updateState('purple')}
              disabled={loading}
              className={`p-8 border-4 pixel-border transition-all ${
                state === 'purple'
                  ? 'bg-purple-500 border-purple-700 scale-105'
                  : 'bg-purple-300 border-purple-500 hover:bg-purple-400'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-4xl mb-2">⚠️</div>
              <div className="font-bold text-xl pixel-text text-white">URGENT ONLY</div>
            </button>

            <button
              onClick={() => updateState('green')}
              disabled={loading}
              className={`p-8 border-4 pixel-border transition-all ${
                state === 'green'
                  ? 'bg-green-500 border-green-700 scale-105'
                  : 'bg-green-300 border-green-500 hover:bg-green-400'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-4xl mb-2">✅</div>
              <div className="font-bold text-xl pixel-text text-white">COME IN</div>
            </button>
          </div>
        </section>

        {/* Display Mode */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 pixel-text">DISPLAY MODE</h2>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => updateMode('solid')}
              disabled={loading}
              className={`p-6 border-4 pixel-border transition-all ${
                mode === 'solid'
                  ? 'bg-blue-500 border-blue-700'
                  : 'bg-blue-200 border-blue-400 hover:bg-blue-300'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="font-bold text-lg pixel-text">SOLID</div>
              <div className="text-sm mt-1">Constant color</div>
            </button>

            <button
              onClick={() => updateMode('ring')}
              disabled={loading}
              className={`p-6 border-4 pixel-border transition-all ${
                mode === 'ring'
                  ? 'bg-blue-500 border-blue-700'
                  : 'bg-blue-200 border-blue-400 hover:bg-blue-300'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="font-bold text-lg pixel-text">RING</div>
              <div className="text-sm mt-1">Rotating ring</div>
            </button>

            <button
              onClick={() => updateMode('flash')}
              disabled={loading}
              className={`p-6 border-4 pixel-border transition-all ${
                mode === 'flash'
                  ? 'bg-blue-500 border-blue-700'
                  : 'bg-blue-200 border-blue-400 hover:bg-blue-300'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="font-bold text-lg pixel-text">FLASH</div>
              <div className="text-sm mt-1">Flashing color</div>
            </button>
          </div>
        </section>

        {/* Red State Special Options */}
        {state === 'red' && (
          <section className="mb-8 bg-red-50 p-6 border-4 border-red-500 pixel-border">
            <h2 className="text-2xl font-bold mb-4 pixel-text text-red-700">
              🔥 RED STATE SPECIAL OPTIONS 🔥
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => toggleSpecialOption('middle_finger')}
                disabled={loading}
                className={`p-6 border-4 pixel-border transition-all ${
                  showMiddleFinger
                    ? 'bg-orange-500 border-orange-700'
                    : 'bg-orange-200 border-orange-400 hover:bg-orange-300'
                } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="text-4xl mb-2">🖕</div>
                <div className="font-bold pixel-text">
                  {showMiddleFinger ? 'SHOWING MIDDLE FINGER' : 'SHOW MIDDLE FINGER'}
                </div>
              </button>

              <button
                onClick={() => toggleSpecialOption('text')}
                disabled={loading}
                className={`p-6 border-4 pixel-border transition-all ${
                  showText
                    ? 'bg-orange-500 border-orange-700'
                    : 'bg-orange-200 border-orange-400 hover:bg-orange-300'
                } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="text-2xl mb-2 font-bold">💬</div>
                <div className="font-bold pixel-text">
                  {showText ? 'SHOWING "FUCK OFF"' : 'SHOW "FUCK OFF"'}
                </div>
              </button>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-gray-600">
          <p className="font-mono">Pico 2W LCD Controller v1.0</p>
        </footer>
      </div>
    </div>
  );
}
