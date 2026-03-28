// API Logger utility for debugging and monitoring
export class ApiLogger {
  private static formatTimestamp(): string {
    return new Date().toISOString();
  }

  static logRequest(endpoint: string, method: string, body?: any) {
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📥 [${this.formatTimestamp()}] INCOMING REQUEST`);
    console.log(`   Method: ${method}`);
    console.log(`   Endpoint: ${endpoint}`);
    if (body) {
      console.log(`   Body:`, JSON.stringify(body, null, 2));
    }
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  }

  static logPicoRequest(picoUrl: string, method: string, body?: any) {
    console.log(`🔄 [${this.formatTimestamp()}] FORWARDING TO PICO`);
    console.log(`   URL: ${picoUrl}`);
    console.log(`   Method: ${method}`);
    if (body) {
      console.log(`   Payload:`, JSON.stringify(body, null, 2));
    }
  }

  static logPicoResponse(status: number, data: any) {
    console.log(`✅ [${this.formatTimestamp()}] PICO RESPONSE`);
    console.log(`   Status: ${status}`);
    console.log(`   Data:`, JSON.stringify(data, null, 2));
  }

  static logError(context: string, error: any) {
    console.error('\n❌━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error(`❌ [${this.formatTimestamp()}] ERROR`);
    console.error(`   Context: ${context}`);
    console.error(`   Error:`, error);
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  }

  static logResponse(endpoint: string, status: number, data: any) {
    console.log(`📤 [${this.formatTimestamp()}] SENDING RESPONSE`);
    console.log(`   Endpoint: ${endpoint}`);
    console.log(`   Status: ${status}`);
    console.log(`   Data:`, JSON.stringify(data, null, 2));
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  }
}
