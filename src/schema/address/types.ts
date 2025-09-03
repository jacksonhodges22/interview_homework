export type Address = {
  street: string;
  city: string;
  zipcode: string;
  // added state field (task 1)
  state: string;
};

export type Addresses = {
  [key: string]: Address;
};

export type Args = {
  username: string;
};

// Added for ticket 2
export type AddressInput = {
  street: string;
  city: string;
  zipcode: string;
  state: string;
};

// Added for ticket 2
export type CreateAddressArgs = {
  username: string;
  input: AddressInput;
};
