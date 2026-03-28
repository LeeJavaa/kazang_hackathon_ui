import { NextRequest, NextResponse } from 'next/server';
import { ApiLogger } from '../logger';

// Configure your Pico 2W IP address/hostname here
const PICO_HOST = process.env.PICO_HOST || 'http://192.168.1.100';

export async function GET() {
  ApiLogger.logRequest('/api/config', 'GET');

  try {
    const picoUrl = `${PICO_HOST}/config`;
    ApiLogger.logPicoRequest(picoUrl, 'GET');

    const response = await fetch(picoUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = { error: 'Failed to fetch config from device' };
      ApiLogger.logError('GET /api/config - Pico returned error', { status: response.status });
      ApiLogger.logResponse('/api/config', response.status, error);
      return NextResponse.json(error, { status: response.status });
    }

    const data = await response.json();
    ApiLogger.logPicoResponse(response.status, data);
    ApiLogger.logResponse('/api/config', 200, data);
    return NextResponse.json(data);
  } catch (error) {
    ApiLogger.logError('GET /api/config - Connection failed', error);
    const errorResponse = { error: 'Failed to connect to device' };
    ApiLogger.logResponse('/api/config', 503, errorResponse);
    return NextResponse.json(errorResponse, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    ApiLogger.logRequest('/api/config', 'POST', body);

    const picoUrl = `${PICO_HOST}/config`;
    ApiLogger.logPicoRequest(picoUrl, 'POST', body);

    const response = await fetch(picoUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      ApiLogger.logError('POST /api/config - Pico returned error', { status: response.status, error: errorData });
      const error = { error: errorData.error || 'Failed to update config' };
      ApiLogger.logResponse('/api/config', response.status, error);
      return NextResponse.json(error, { status: response.status });
    }

    const data = await response.json();
    ApiLogger.logPicoResponse(response.status, data);
    ApiLogger.logResponse('/api/config', 200, data);
    return NextResponse.json(data);
  } catch (error) {
    ApiLogger.logError('POST /api/config - Connection failed', error);
    const errorResponse = { error: 'Failed to connect to device' };
    ApiLogger.logResponse('/api/config', 503, errorResponse);
    return NextResponse.json(errorResponse, { status: 503 });
  }
}
