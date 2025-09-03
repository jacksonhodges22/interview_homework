import { getAddress, createAddress } from "./address/address";
import { Address, Args, CreateAddressArgs } from "./address/types";

export const resolvers = {
  Query: {
    address: (parent: any, args: Args, context: any, info: any): Address => {
      return getAddress(parent, args, context);
    },
  },
  // Added for ticket 2
  Mutation: {
    createAddress: (parent: any, args: CreateAddressArgs, context: any, info: any): Address => {
      return createAddress(parent, args, context);
    },
  }
};
