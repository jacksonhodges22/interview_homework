import winston from 'winston';

export class Logger {
  private winston: any;
  requestId: string = '';

  // Added for ticket 4
  client: string = '';
  
  constructor() {
    this.winston = winston.createLogger({
      level: 'info',
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
      transports: [new winston.transports.Console()]
    });
  }

  setRequestId(requestId: string) {
    this.requestId = requestId;
  }

  // Added for ticket 4
  setClient(client: string) {
    this.client = client;
  }

  // updated for ticket 4
  info(message: string, meta?: object) {
    this.winston.info(message, {
      requestId: this.requestId,
      client: this.client,
      ...meta
    });
  }

  // updated for ticket 4
  error(message: string, meta?: object) {
    this.winston.error(message, {
      requestId: this.requestId,
      client: this.client,
      ...meta
    });
  }

  // updated for ticket 4
  warn(message: string, meta?: object) {
    this.winston.warn(message, {
      requestId: this.requestId,
      client: this.client,
      ...meta
    });
  }
}
