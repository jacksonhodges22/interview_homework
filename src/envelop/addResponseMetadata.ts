// Added file for ticket 5


import type { Plugin } from '@envelop/core';
import { ContextType } from '../types';

export const addResponseMetadata = (): Plugin<ContextType> => {
  return {
    onExecute({ args }) {
      return {
        onExecuteDone({ result, setResult }) {
          const requestId = args.contextValue.requestId;
          const enhancedResult = {
            ...result,
            metadata: {
              requestId: requestId,
            },
          };

          setResult(enhancedResult);
        },
      };
    },
  };
};
