GENERAL INFO

sever.ts
    - creates HTTP server with node
    - Yoga used as framework
    - runs server on port 4000

schema.ts
    - @graphql-tools to load and merge schema files
        - loadFilesSync: synchronously load graphql schema definition or resolver files
        - mergeResolvers: combine multiple resolver objects into a single resolver object
        - makeExecutableSchema: combines SDL with resolver functions to produce executable graphql schema instance
            - type defs from src/schema/schema.graphql and src/schema/address/address.graphql
            - resolvers from resolvers.ts

schema
    - one main query in schema.graphql
        - required username param, returns Address type

    address.graphql
        - contains address type, consisting of street, city, zipcode
    
    address/types.ts
        - typescript type defs that are the same as the graphql schema

resolvers.ts
    - maps graphql ops to resolver functions
    - only has address query resolver


TICKET 1
    - add state field to schema/address/address.graphql file
    - add state field to schema/address/types.ts
    - field added as optional to maintain consistency

TICKET 2
    - will be a create operation
    - use fs-extra for reading/modifying addresses.json

    schema.graphql
        - add createAddress mutation
            - will require a username and address input
            - returns address type

        - add AddressInput
            - consists of street, city, zipcode, state
                - all fields currently not required (maybe update this?)

    address/types.ts
        - Add type for AddressInput
            - consists of street, city, zipcode, state
        - Add type for CreateAddressArgs (used in resolver)
            - consists of username and AddressInput

    resolvers.ts
        - add createAddress mutation
        - follows same pattern as the Query from the root resolver

    - address.ts
        - where heavy lifting happens
        - utilizing fs-extra, update existing code to use fs-extra to read JSON file of addresses
            - reading synchronously currently

        - follow pattern of public createAddress and private _createAddress

        - createAddress calls helper _createAddress function to manipulate JSON file
        - wrap in try/catch so we can handle errors
        
        - when called, _createAddress will check for existing address with given username
            - if one already exists we will throw an error, we only want to create new addresses not smash existing ones per the requirements


    TESTING FOR TICKET 2
    - ran dev server
    - created new address, filled in all fields for city, state, zip, and street
        - successfully created "record" and could see record present in JSON file locally
        
    - tried to create address with already existing username
        - received error, this is expected behavior based on our implementation as we don't want to smash existing records

    - created record only used "some" of the fields for an address as I did not make the fields required
        - record created successfully when populating only "some" of the address fields
        - may be best to make at least the street required but no requirement for this so leaving for now

TICKET 3
    - THINGS TO THINK ABOUT
        - How can you make sure you are not duplicating an implementation in every resolver?
        - How can you return a consistent user friendly error message for all resolvers?

    - Use envelop plugin to validate client header exists before any resolver runs
        - reference buildHeaders plugin as example for building plugin

    - use onContextBuilding like buildHeaders (runs first, able to validate headers before graphql processing, rejects request early)

    - create separate file (plugin) for separation of logic
    - Throws error if "client" header is not available
    - set as first plugin to run (before buildHeaders) in index.ts

    TESTING FOR TICKET 3
    - Ran dev server
    - Schema itself will not load at first
    - Once "client" header is set in playground and page is refreshed, schema will load
    - If request is made with client header, everything works normally.
    - If no client header is present, receieve error: "Missing required client header"

TICKET 4

    - Add client to task (same as requestId)
    - Update winston logging methods to directly include client and requestId from logging instance
        - requestId was not present in the logs before including this change (only timestamp and message sent in log and metadata object from the resolver)
    - Possible timing bug that was preventing requestId from showing up in logs
    - At time useLogger was running (onParse), the client and requestId were still undefined and not showing up in the logs.
        - tried this without my new validateClient plugin(commented in index.ts) to find the root of the missing requestId was not due to my addition

        - Updated to onContextBuilding hook so that all three plugins are running in the same lifecycle phase (all three plugins use this now and run in the order specified in index.ts)
            - Based on console logs I added it appeared that the useLogger plugin was running before the validateClient and buildHeaders plugin, so the values for client and requestId were undefined

        - Resolved issue 

        TESTING FOR TICKET 4
        - Winston logs now show requestId and client with every log

TICKET 5
- Utilize onExecuteDone hook: https://the-guild.dev/graphql/envelop/docs/plugins/lifecycle#onexecutedone

- Need to nest onExecuteDone within onExecute as shown in the docs, as this hook has a before and after phase 

- add "metadata" object to result containing "requestId" field

    TESTING for Ticket 5
    - All results now contain request ID
        






