import type { Plugin } from '@envelop/core';
import { v4 as uuid } from 'uuid';
import { ContextType } from '../types';

export const buildHeaders = (): Plugin<ContextType> => {
  return {
    onContextBuilding({ context, extendContext }) {
      //console.log('onContextBuilding buildHeaders');
      // console.log('context', context);
      console.log('buildHeaders');
      console.log('clientHeader', context.clientHeader);
      const requestId = uuid();
      console.log('requestId', requestId);
      extendContext({ requestId: requestId });
    },
  };
};
