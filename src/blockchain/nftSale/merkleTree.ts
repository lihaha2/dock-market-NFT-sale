import { SimpleMerkleTree } from '@openzeppelin/merkle-tree'
import { type Address } from 'viem'
import { leafsWhitelist, leafsPublic, leafsRefund } from './assets'

type Leafs = Record<Address, Address>

interface Modifiers {
  isClaim?: boolean
  isRefund?: boolean
}

interface IGetProofProps extends Modifiers {
  address: Address
}

// Нормализуем hex: гарантируем 0x и lowercase
const norm = (leaf: string) => leaf.toLowerCase()

const createTree = (leafs: Leafs) => {
  // leafs.json values — уже bytes32 (32 байта)
  const leaves: string[] = Object.values(leafs).map((leaf) => norm(leaf))
  // SimpleMerkleTree.of принимает массив bytes32; второй аргумент — options
  return SimpleMerkleTree.of(leaves, { sortLeaves: false })
}

const getRoot = ({ isClaim, isRefund }: Modifiers) => {
  const leafs = isClaim ? leafsPublic : isRefund ? leafsRefund : leafsWhitelist
  const tree = createTree(leafs)
  return tree.root // returns hex root (0x...)
}

const getTreeData = ({ address, isClaim, isRefund }: IGetProofProps) => {
  const leafs = isClaim ? leafsPublic : isRefund ? leafsRefund : leafsWhitelist
  const tree = createTree(leafs)
  const leaf = (leafs as Record<string, string>)[address.toLowerCase()]
  if (!leaf) {
    console.error('[getTreeData] Account not found')
    return { proof: undefined, leaf: undefined }
  }
  const normalizedLeaf = norm(leaf)
  // getProof accepts the bytes32 value or the index
  const proof = tree.getProof(normalizedLeaf) as Address[]
  return { proof, leaf: normalizedLeaf }
}

export { getTreeData, getRoot }
