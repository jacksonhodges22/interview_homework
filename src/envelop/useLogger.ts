import type { Plugin } from '@envelop/core';
import uuid from 'uuid';
import { Logger } from '../logger';
import { ContextType } from '../types';

export const useLogger = (): Plugin<ContextType> => {
  return {
    // Updated to use onContextBuilding hook for Task 4
    onContextBuilding({ context, extendContext }) {
      const logger = new Logger();

      console.log('useLogger');
      console.log('requestId', context.requestId);
      console.log('clientHeader', context.clientHeader);
      logger.setRequestId(context.requestId);

      // Added for ticket 4
      logger.setClient(context.clientHeader);

      extendContext({ logger: logger });
    },
  };
};
