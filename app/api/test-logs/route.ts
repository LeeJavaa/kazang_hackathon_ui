import { NextRequest, NextResponse } from 'next/server';
import { ApiLogger } from '../logger';

// Test endpoint to verify logging is working
export async function GET() {
  ApiLogger.logRequest('/api/test-logs', 'GET');

  const responseData = {
    message: 'Test endpoint - logging is working!',
    timestamp: new Date().toISOString(),
  };

  ApiLogger.logResponse('/api/test-logs', 200, responseData);
  return NextResponse.json(responseData);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    ApiLogger.logRequest('/api/test-logs', 'POST', body);

    const responseData = {
      message: 'Test POST received',
      receivedData: body,
      timestamp: new Date().toISOString(),
    };

    ApiLogger.logResponse('/api/test-logs', 200, responseData);
    return NextResponse.json(responseData);
  } catch (error) {
    ApiLogger.logError('POST /api/test-logs', error);
    return NextResponse.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    );
  }
}
