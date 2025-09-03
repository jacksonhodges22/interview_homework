// Created this file for ticket 3

import type { Plugin } from '@envelop/core';
import { ContextType } from '../types';
import { GraphQLError } from 'graphql';

export const validateClient = (): Plugin<ContextType> => {
  return {
    onContextBuilding({ context, extendContext }) {
      console.log('onContextBuilding validateClient');
      const request = (context as any).request;

      const clientHeader = request.headers.get('client');

      if (!clientHeader) {
        throw new GraphQLError('Missing required client header');
      }

      console.log('clientHeader', clientHeader);
      extendContext({ clientHeader: clientHeader });
    },
  };
};
