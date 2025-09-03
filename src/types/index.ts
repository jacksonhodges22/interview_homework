import { Logger } from '../logger';

export type ContextType = {
  requestId: string;
  logger: Logger;
  // Added for ticket 3
  clientHeader: string;
};
