export const abi = [
  {
    inputs: [
      {
        internalType: 'address',
        name: 'dockMarketNFTAddress',
        type: 'address',
      },
      {
        internalType: 'uint32',
        name: 'publicAllocation',
        type: 'uint32',
      },
      {
        internalType: 'uint64',
        name: 'whitelistPrice',
        type: 'uint64',
      },
      {
        internalType: 'uint64',
        name: 'publicPrice',
        type: 'uint64',
      },
    ],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    inputs: [],
    name: 'AccessControlBadConfirmation',
    type: 'error',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
      {
        internalType: 'bytes32',
        name: 'neededRole',
        type: 'bytes32',
      },
    ],
    name: 'AccessControlUnauthorizedAccount',
    type: 'error',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'target',
        type: 'address',
      },
    ],
    name: 'AddressEmptyCode',
    type: 'error',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
    ],
    name: 'AddressInsufficientBalance',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__IncorrectState',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__InvalidTimestamp',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__InvalidValue',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__MerkleProofFailed',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__NoAllocation',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__NothingToClaim',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__TotalSupplyExceeded',
    type: 'error',
  },
  {
    inputs: [],
    name: 'DockMarketNFTSale__ZeroAddress',
    type: 'error',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'implementation',
        type: 'address',
      },
    ],
    name: 'ERC1967InvalidImplementation',
    type: 'error',
  },
  {
    inputs: [],
    name: 'ERC1967NonPayable',
    type: 'error',
  },
  {
    inputs: [],
    name: 'FailedInnerCall',
    type: 'error',
  },
  {
    inputs: [],
    name: 'InvalidInitialization',
    type: 'error',
  },
  {
    inputs: [],
    name: 'NotInitializing',
    type: 'error',
  },
  {
    inputs: [],
    name: 'ProxyUpgradeChecker__E0',
    type: 'error',
  },
  {
    inputs: [],
    name: 'UUPSUnauthorizedCallContext',
    type: 'error',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'slot',
        type: 'bytes32',
      },
    ],
    name: 'UUPSUnsupportedProxiableUUID',
    type: 'error',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'receiver',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'presaleAmount',
        type: 'uint32',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'whitelistAmount',
        type: 'uint32',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'publicAmount',
        type: 'uint32',
      },
    ],
    name: 'Claimed',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'depositedAmount',
        type: 'uint256',
      },
      {
        indexed: true,
        internalType: 'bool',
        name: 'isWhitelist',
        type: 'bool',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'purchasedAmount',
        type: 'uint32',
      },
    ],
    name: 'Deposited',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint64',
        name: 'version',
        type: 'uint64',
      },
    ],
    name: 'Initialized',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'address',
        name: 'newFundAddress',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'address',
        name: 'newTreasuryAddress',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'caller',
        type: 'address',
      },
    ],
    name: 'ReceiverSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        indexed: true,
        internalType: 'bytes32',
        name: 'previousAdminRole',
        type: 'bytes32',
      },
      {
        indexed: true,
        internalType: 'bytes32',
        name: 'newAdminRole',
        type: 'bytes32',
      },
    ],
    name: 'RoleAdminChanged',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'sender',
        type: 'address',
      },
    ],
    name: 'RoleGranted',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'sender',
        type: 'address',
      },
    ],
    name: 'RoleRevoked',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint32',
        name: 'newPresaleReserve',
        type: 'uint32',
      },
      {
        indexed: false,
        internalType: 'bytes32',
        name: 'newPresaleRoot',
        type: 'bytes32',
      },
      {
        indexed: false,
        internalType: 'bytes32',
        name: 'newWhitelistRoot',
        type: 'bytes32',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'caller',
        type: 'address',
      },
    ],
    name: 'RootsSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint32',
        name: 'newWhitelistStart',
        type: 'uint32',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'newWhitelistEnd',
        type: 'uint32',
      },
      {
        indexed: false,
        internalType: 'uint32',
        name: 'newPublicStart',
        type: 'uint32',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'caller',
        type: 'address',
      },
    ],
    name: 'TimestampsSet',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'implementation',
        type: 'address',
      },
    ],
    name: 'Upgraded',
    type: 'event',
  },
  {
    inputs: [],
    name: 'DEFAULT_ADMIN_ROLE',
    outputs: [
      {
        internalType: 'bytes32',
        name: '',
        type: 'bytes32',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'UPGRADE_INTERFACE_VERSION',
    outputs: [
      {
        internalType: 'string',
        name: '',
        type: 'string',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint32',
        name: 'presaleAllocation',
        type: 'uint32',
      },
      {
        internalType: 'bytes32[]',
        name: 'presaleProof',
        type: 'bytes32[]',
      },
      {
        internalType: 'address',
        name: 'receiver',
        type: 'address',
      },
    ],
    name: 'claim',
    outputs: [
      {
        internalType: 'uint32',
        name: 'claimedAmount',
        type: 'uint32',
      },
    ],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'contractName',
    outputs: [
      {
        internalType: 'string',
        name: 'thisContractName',
        type: 'string',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint32',
        name: 'whitelistAllocation',
        type: 'uint32',
      },
      {
        internalType: 'bytes32[]',
        name: 'whitelistProof',
        type: 'bytes32[]',
      },
    ],
    name: 'deposit',
    outputs: [
      {
        internalType: 'uint32',
        name: 'purchasedAmount',
        type: 'uint32',
      },
    ],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
    ],
    name: 'getRoleAdmin',
    outputs: [
      {
        internalType: 'bytes32',
        name: '',
        type: 'bytes32',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getSaleData',
    outputs: [
      {
        components: [
          {
            internalType: 'enum IDockMarketNFTSale.State',
            /** @description: 0 preparation, 1 whitelist, 2 public, 3 claim */
            name: 'currentState',
            type: 'uint8',
          },
          {
            internalType: 'uint32',
            name: 'publicAllocation',
            type: 'uint32',
          },
          {
            internalType: 'uint64',
            name: 'whitelistPrice',
            type: 'uint64',
          },
          {
            internalType: 'uint64',
            name: 'publicPrice',
            type: 'uint64',
          },
          {
            internalType: 'uint32',
            name: 'whitelistStart',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'whitelistEnd',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'publicStart',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'presaleDeposited',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'whitelistDeposited',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'publicDeposited',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'presaleClaimed',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'whitelistClaimed',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'publicClaimed',
            type: 'uint32',
          },
          {
            internalType: 'bytes32',
            name: 'presaleRoot',
            type: 'bytes32',
          },
          {
            internalType: 'bytes32',
            name: 'whitelistRoot',
            type: 'bytes32',
          },
          {
            internalType: 'address',
            name: 'fundAddress',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'treasuryAddress',
            type: 'address',
          },
          {
            internalType: 'address',
            name: 'dockMarketNFTAddress',
            type: 'address',
          },
          {
            internalType: 'uint256',
            name: 'maxTotalSupply',
            type: 'uint256',
          },
          {
            internalType: 'uint256',
            name: 'currentTotalSupply',
            type: 'uint256',
          },
        ],
        internalType: 'struct IDockMarketNFTSale.SaleData',
        name: 'saleData',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'getUserData',
    outputs: [
      {
        components: [
          {
            internalType: 'uint32',
            name: 'whitelistDeposited',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'publicDeposited',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'presaleClaimed',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'whitelistClaimed',
            type: 'uint32',
          },
          {
            internalType: 'uint32',
            name: 'publicClaimed',
            type: 'uint32',
          },
        ],
        internalType: 'struct IDockMarketNFTSale.UserData',
        name: 'userData',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
    ],
    name: 'grantRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
    ],
    name: 'hasRole',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'defaultAdmin',
        type: 'address',
      },
    ],
    name: 'initialize',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'proxiableUUID',
    outputs: [
      {
        internalType: 'bytes32',
        name: '',
        type: 'bytes32',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        internalType: 'address',
        name: 'callerConfirmation',
        type: 'address',
      },
    ],
    name: 'renounceRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes32',
        name: 'role',
        type: 'bytes32',
      },
      {
        internalType: 'address',
        name: 'account',
        type: 'address',
      },
    ],
    name: 'revokeRole',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'newFundAddress',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'newTreasuryAddress',
        type: 'address',
      },
    ],
    name: 'setReceivers',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint32',
        name: 'newPresaleDeposited',
        type: 'uint32',
      },
      {
        internalType: 'bytes32',
        name: 'newPresaleRoot',
        type: 'bytes32',
      },
      {
        internalType: 'bytes32',
        name: 'newWhitelistRoot',
        type: 'bytes32',
      },
    ],
    name: 'setRoots',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint32',
        name: 'newWhitelistStart',
        type: 'uint32',
      },
      {
        internalType: 'uint32',
        name: 'newWhitelistEnd',
        type: 'uint32',
      },
      {
        internalType: 'uint32',
        name: 'newPublicStart',
        type: 'uint32',
      },
    ],
    name: 'setTimestamps',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'bytes4',
        name: 'interfaceId',
        type: 'bytes4',
      },
    ],
    name: 'supportsInterface',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'newImplementation',
        type: 'address',
      },
      {
        internalType: 'bytes',
        name: 'data',
        type: 'bytes',
      },
    ],
    name: 'upgradeToAndCall',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
] as const
