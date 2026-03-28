import { NextResponse } from 'next/server';
import { ApiLogger } from '../logger';

// Configure your Pico 2W IP address/hostname here
const PICO_HOST = process.env.PICO_HOST || 'http://192.168.1.100';

export async function GET() {
  ApiLogger.logRequest('/api/health', 'GET');

  try {
    const picoUrl = `${PICO_HOST}/health`;
    ApiLogger.logPicoRequest(picoUrl, 'GET');

    const response = await fetch(picoUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = { error: 'Device health check failed' };
      ApiLogger.logError('GET /api/health - Pico returned error', { status: response.status });
      ApiLogger.logResponse('/api/health', response.status, error);
      return NextResponse.json(error, { status: response.status });
    }

    const data = await response.json();
    ApiLogger.logPicoResponse(response.status, data);
    ApiLogger.logResponse('/api/health', 200, data);
    return NextResponse.json(data);
  } catch (error) {
    ApiLogger.logError('GET /api/health - Connection failed', error);
    const errorResponse = { error: 'Failed to connect to device' };
    ApiLogger.logResponse('/api/health', 503, errorResponse);
    return NextResponse.json(errorResponse, { status: 503 });
  }
}
