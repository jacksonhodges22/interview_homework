// import * as addressTable from '../../../data/addresses.json';
import * as fs from 'fs-extra';
import path from 'path';
import { Addresses, Address, Args, CreateAddressArgs } from './types';
import { GraphQLError } from 'graphql';

// const addresses = addressTable as Addresses;

// Added for ticket 2 (using fs-extra to read/write JSON file)
const addressesPath = path.join(__dirname, '../../../data/addresses.json');
const addresses = fs.readJsonSync(addressesPath) as Addresses;

const _getAddress = (username: string): Address | null => {
  return addresses[username];
};

// Added for ticket 2
const _createAddress = (username: string, address: Address): Address => {
  if (addresses[username]) {
    // only want to create address if it doesn't exist, don't want to smash existing record
    throw new Error('Address already exists');
  }

  addresses[username] = address;
  fs.writeJsonSync(addressesPath, addresses);

  return address;
};

export const getAddress = (_: any, args: Args, context: any): Address => {
  context.logger.info('getAddress', {'ACTION': 'Enter resolver'});
  const address = _getAddress(args.username);
  if (address) {
    context.logger.info('getAddress', {'ACTION': 'Returning address'});
    return address;
  }
  context.logger.error('getAddress', {'ERROR': 'No address found'});
  throw new GraphQLError('No address found in getAddress resolver');
};

// Added for ticket 2
export const createAddress = (_: any, args: CreateAddressArgs, context: any): Address => {
  context.logger.info('createAddress', {'ACTION': 'Enter resolver'});
  
  try {
    const address = _createAddress(args.username, args.input);
    context.logger.info('createAddress', {'ACTION': 'Address created'});
    return address;
  } catch (error) {
    context.logger.error('createAddress', {'ERROR': 'Error creating address'});
    throw new GraphQLError('Error creating address in createAddress resolver');
  }
}

