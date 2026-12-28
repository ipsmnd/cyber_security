K.courses.push({
 "id": 6,
 "chapters": [
  {
   "n": 51,
   "title": "Introduction to Bitcoin",
   "desc": "A payment system with no bank: the problem it set out to solve and how it began.",
   "keys": "Bitcoin, Satoshi Nakamoto, double spending, peer-to-peer, halving",
   "lab": "blockchain",
   "related": [
    52,
    55,
    56
   ],
   "sections": [
    {
     "h": "The pieces",
     "t": "Bitcoin joins ideas that already existed. *Digital signatures* prove who may spend. A *peer-to-peer network* passes payments along with no central server. *Proof of work* decides which group of payments is added next. A *chain of hashes* fixes the order. The new part was the combination, which lets anyone join and still reach agreement."
    },
    {
     "h": "A fixed schedule",
     "t": "New coins appear only as rewards to miners. The reward began at 50 bitcoin and halves every 210,000 blocks, about four years. It has been 3.125 since April 2024. The total will approach 21 million around the year 2140. The rules are enforced by the thousands of computers, called **nodes**, that check every block."
    },
    {
     "h": "Myths",
     "t": "It is not anonymous. Every payment is public and tied to addresses, which can often be linked to people. It is not controlled by its unknown creator. It is not a company. It is not free of cost, since mining uses a great deal of electricity. Its price has risen and fallen sharply, and a payment sent by mistake cannot be reversed by anyone."
    }
   ],
   "history": [
    {
     "y": "1997",
     "t": "Adam Back proposes Hashcash, a proof of work against spam."
    },
    {
     "y": "1998",
     "t": "Wei Dai and Nick Szabo describe early ideas for decentralised money."
    },
    {
     "y": "2008",
     "t": "The Bitcoin paper is posted to a cryptography mailing list."
    },
    {
     "y": "2009",
     "t": "The first block is mined on 3 January."
    },
    {
     "y": "2010",
     "t": "Two pizzas are bought for 10,000 bitcoin on 22 May."
    }
   ],
   "terms": [
    {
     "t": "Double spending",
     "d": "Using the same digital money more than once."
    },
    {
     "t": "Node",
     "d": "A computer that stores the ledger and checks every transaction and block."
    },
    {
     "t": "Halving",
     "d": "The cut in the block reward by half every 210,000 blocks."
    },
    {
     "t": "Peer-to-peer",
     "d": "A network whose members connect directly, with no central server."
    }
   ],
   "check": [
    {
     "q": "Why can a signature alone not stop double spending?",
     "a": "You could sign two valid payments of the same coin. Everyone needs to agree which came first."
    },
    {
     "q": "Who enforces the 21 million limit?",
     "a": "The nodes. They reject any block that creates too much."
    }
   ],
   "quiz": [
    {
     "q": "Which problem did Bitcoin set out to solve without a bank?",
     "a": "Double spending",
     "w": [
      "Slow computers",
      "Weak passwords",
      "Paper shortages"
     ],
     "why": "A shared ledger decides which payment came first."
    },
    {
     "q": "How often does the block reward halve?",
     "a": "Every 210,000 blocks, about four years",
     "w": [
      "Every year",
      "Every 21 million blocks",
      "Whenever the price of one coin doubles"
     ],
     "why": "It follows the block count and not the calendar."
    },
    {
     "q": "Is Bitcoin anonymous?",
     "a": "No, addresses and payments are public",
     "w": [
      "Yes, completely",
      "Yes, because no names are ever stored",
      "Only for miners"
     ],
     "why": "It is better described as pseudonymous."
    },
    {
     "q": "What happens to a payment sent to the wrong address?",
     "a": "It cannot be reversed by the network",
     "w": [
      "The bank refunds it",
      "Miners return it after six more blocks",
      "It expires in a day"
     ],
     "why": "There is no central operator to appeal to."
    },
    {
     "q": "What did Hashcash contribute?",
     "a": "Proof of work",
     "w": [
      "Digital signatures",
      "The internet",
      "Smart contracts"
     ],
     "why": "It was designed to make sending spam costly."
    }
   ],
   "practice": [
    {
     "q": "After three halvings from 50, what is the reward?",
     "a": "50, 25, 12.5, 6.25. After three halvings it is 6.25."
    },
    {
     "q": "A stranger promises to double any bitcoin you send. Use this chapter to explain why it is a trap.",
     "a": "Payments cannot be reversed, so once sent the coins are gone, and there is no operator to complain to."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "woman",
      0.4,
      1.5,
      "Asha",
      "Has one coin."
     ],
     [
      "r",
      "person",
      6.4,
      0,
      "Ravi",
      "Expects the coin."
     ],
     [
      "m",
      "person",
      6.4,
      3.3,
      "Meera",
      "Is promised the same coin."
     ],
     [
      "l",
      "book",
      9.8,
      1.6,
      "Shared ledger",
      "Copied on thousands of computers."
     ],
     [
      "n",
      "net",
      3.4,
      3.3,
      "Network",
      "Passes messages and checks rules."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "r",
        "k": "open",
        "l": "coin"
       },
       {
        "f": "a",
        "t": "m",
        "k": "bad",
        "l": "same coin"
       }
      ],
      "The problem",
      "A digital coin is only data. Asha signs it to two people."
     ],
     [
      [
       {
        "f": "a",
        "t": "n",
        "k": "open",
        "l": "coin to Ravi"
       },
       {
        "f": "a",
        "t": "n",
        "k": "bad",
        "l": "coin to Meera"
       }
      ],
      "Tell everyone",
      "Both payments reach the network. Each signature is valid."
     ],
     [
      [
       {
        "f": "n",
        "t": "l",
        "k": "open",
        "l": "Ravi first"
       }
      ],
      "Agree on the order",
      "The network records one of them. The order is now fixed for everybody."
     ],
     [
      [
       {
        "f": "l",
        "t": "r",
        "k": "open",
        "l": "accepted"
       },
       {
        "f": "l",
        "t": "m",
        "k": "bad",
        "l": "refused"
       }
      ],
      "One winner",
      "The second payment spends a coin that is already gone. Every node refuses it."
     ]
    ]
   },
   "intro": "A digital photo can be copied for ever. If money were a file, you could spend it and keep it. Banks solve this **double-spending** problem by keeping one official ledger. In October 2008, a paper signed Satoshi Nakamoto described how a network of strangers could keep that ledger together. // Whatever you think of its price, the engineering is worth understanding.",
   "obj": [
    "State the double-spending problem",
    "Describe what Bitcoin is made of",
    "Separate facts from common myths"
   ],
   "code": {
    "h": "The supply in one loop",
    "t": "let reward = 50, total = 0;\nfor (let era = 0; era < 33; era++) {\n  total += 210000 * reward;\n  reward /= 2;\n}\ntotal    // just under 21,000,000"
   },
   "demo": {
    "h": "Read a public ledger",
    "s": [
     "Open any public Bitcoin block explorer in your browser",
     "Find the latest block and note its height and time",
     "Open one transaction and count its inputs and outputs",
     "Look for names: you will find none, only addresses",
     "Discuss what an investigator could still learn from it"
    ]
   },
   "apps": [
    "Some people use it to send value across borders",
    "A number of companies and funds hold it as an asset",
    "Its design influenced thousands of later systems"
   ],
   "summary": "Bitcoin replaces a bank's private ledger with a public one that strangers keep together. Signatures, hashing, proof of work and fixed rules make that possible, along with risks that users must bear themselves.",
   "take": [
    "The key problem is agreeing on order",
    "Payments are public and permanent",
    "Nodes enforce the rules"
   ],
   "reading": [
    "Satoshi Nakamoto, Bitcoin: A Peer-to-Peer Electronic Cash System, 2008",
    "Mastering Bitcoin by Andreas Antonopoulos and David Harding",
    "Bitcoin and Cryptocurrency Technologies by Narayanan and others"
   ],
   "words": 802,
   "mins": 10
  },
  {
   "n": 52,
   "title": "Blockchain Technology",
   "desc": "Blocks, hashes and Merkle trees: how a shared ledger resists editing.",
   "keys": "blockchain, block, Merkle tree, ledger, immutability, fork",
   "lab": "blockchain",
   "related": [
    28,
    51,
    57
   ],
   "sections": [
    {
     "h": "A block",
     "t": "Each block has a **header** and a list of transactions. The header holds the previous block's hash, a timestamp, a difficulty target, a nonce and one hash that sums up all the transactions. Because each header includes the previous hash, the blocks form a chain, and one altered letter changes every hash after it."
    },
    {
     "h": "Merkle trees",
     "t": "The transactions are hashed in pairs, then the hashes are hashed in pairs, until one remains: the **Merkle root**. To prove that a payment is among 4,096 others, you need only 12 hashes and not the full list. This lets a phone check a payment without storing the ledger."
    },
    {
     "h": "Hard to change, not impossible",
     "t": "Hashes make changes visible. What makes them expensive is **consensus**, such as proof of work, together with many independent copies. A chain run by three companies can be rewritten if they agree to do so. Before choosing a blockchain, ask: are there several writers who do not trust each other, with nobody acceptable to all? If not, an ordinary database is faster, cheaper and easier to correct."
    }
   ],
   "history": [
    {
     "y": "1979",
     "t": "Ralph Merkle patents the hash tree that carries his name."
    },
    {
     "y": "1991",
     "t": "Haber and Stornetta link document hashes in time to prevent backdating."
    },
    {
     "y": "2009",
     "t": "Bitcoin combines linked blocks with proof of work."
    },
    {
     "y": "2015",
     "t": "The Linux Foundation begins Hyperledger for business networks."
    }
   ],
   "terms": [
    {
     "t": "Block",
     "d": "A batch of transactions with a header that links it to the previous block."
    },
    {
     "t": "Merkle root",
     "d": "One hash that summarises all the transactions in a block."
    },
    {
     "t": "Genesis block",
     "d": "The first block in a chain."
    },
    {
     "t": "Fork",
     "d": "A split in which two versions of the chain exist for a time or permanently."
    }
   ],
   "check": [
    {
     "q": "Does a blockchain guarantee that its data is true?",
     "a": "No. It guarantees that recorded data was not changed. False data stays false for ever."
    },
    {
     "q": "Why does a Merkle proof for 4,096 items need 12 hashes?",
     "a": "Each level halves the list, and 2¹² = 4,096."
    }
   ],
   "quiz": [
    {
     "q": "What links one block to the next?",
     "a": "The hash of the previous header",
     "w": [
      "The signature of the person paying",
      "A shared key",
      "The miner's name"
     ],
     "why": "Any change breaks the link."
    },
    {
     "q": "What does a Merkle tree allow?",
     "a": "Short proofs that an item is included",
     "w": [
      "Encryption of payments",
      "Payments to be reversed within a day",
      "Reversal of payments"
     ],
     "why": "A few hashes replace the full list."
    },
    {
     "q": "Changing block 5 in a chain of 100 affects",
     "a": "blocks 5 to 100",
     "w": [
      "block 5 only",
      "blocks 1 to 5",
      "block 100 only"
     ],
     "why": "Each later header depends on the one before."
    },
    {
     "q": "When is an ordinary database the better choice?",
     "a": "When one trusted party can run it",
     "w": [
      "When rivals share records with no referee",
      "When nobody may edit",
      "When many copies are wanted"
     ],
     "why": "It is faster and mistakes can be fixed."
    },
    {
     "q": "Who introduced linked timestamps for documents in 1991?",
     "a": "Haber and Stornetta",
     "w": [
      "Diffie and Hellman",
      "Rivest and Shamir",
      "Dai and Szabo"
     ],
     "why": "Their work is cited in the Bitcoin paper."
    }
   ],
   "practice": [
    {
     "q": "How many hashes prove membership among one million transactions?",
     "a": "About 20, since 2²⁰ is just over one million."
    },
    {
     "q": "A village cooperative wants a blockchain for its 50 members' savings record, run by one office. What do you suggest?",
     "a": "With one trusted operator, use a database with backups and a published daily hash or printed statement, which gives evidence of tampering at little cost."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "block",
      0.4,
      1.4,
      "Block 1",
      "Starts the chain in this picture."
     ],
     [
      "b",
      "block",
      3.6,
      1.4,
      "Block 2",
      "Holds the fingerprint of block 1."
     ],
     [
      "c",
      "block",
      6.8,
      1.4,
      "Block 3",
      "Holds the fingerprint of block 2."
     ],
     [
      "d",
      "block",
      10,
      1.4,
      "Block 4",
      "Holds the fingerprint of block 3."
     ],
     [
      "e",
      "spy",
      0.4,
      3.8,
      "Editor",
      "Wants to change an old payment."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "open",
        "l": "hash 1"
       },
       {
        "f": "b",
        "t": "c",
        "k": "open",
        "l": "hash 2"
       },
       {
        "f": "c",
        "t": "d",
        "k": "open",
        "l": "hash 3"
       }
      ],
      "Linked",
      "Each block begins with the fingerprint of the one before."
     ],
     [
      [
       {
        "f": "e",
        "t": "a",
        "k": "bad",
        "l": "5 to 500"
       }
      ],
      "One edit",
      "Block 1 now has a different fingerprint."
     ],
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "bad",
        "l": "mismatch"
       },
       {
        "f": "b",
        "t": "c",
        "k": "bad",
        "l": "mismatch"
       },
       {
        "f": "c",
        "t": "d",
        "k": "bad",
        "l": "mismatch"
       }
      ],
      "The break spreads",
      "Block 2 points to a fingerprint that no longer exists. Everything after it is rejected."
     ],
     [
      [
       {
        "f": "d"
       },
       {
        "f": "c"
       },
       {
        "f": "b"
       },
       {
        "f": "a"
       }
      ],
      "Too much to redo",
      "The editor must rebuild every later block faster than the whole network adds new ones, and replace every copy."
     ]
    ]
   },
   "intro": "Imagine a class notebook where every page begins with a fingerprint of the page before. Tear out or alter page 5 and the fingerprint on page 6 no longer fits. To hide the change you would have to rewrite every later page, in every student's copy. // That is a blockchain. The rest is detail, and the detail decides whether it is useful.",
   "obj": [
    "Describe the contents of a block",
    "Explain how a Merkle tree proves membership",
    "Decide whether a problem needs a blockchain"
   ],
   "code": {
    "h": "A chain in a few lines",
    "t": "const block = (prev, data) => {\n  const hash = sha256(prev + JSON.stringify(data));\n  return { prev, data, hash };\n};\nconst a = block(\"0\", [\"start\"]);\nconst b = block(a.hash, [\"Asha pays Ravi 5\"]);\nconst c = block(b.hash, [\"Ravi pays Meera 2\"]);\n// edit a.data and b.prev no longer matches sha256 of a"
   },
   "demo": {
    "h": "Break a chain",
    "s": [
     "Open the blockchain lab",
     "Add two transactions and mine them",
     "Change an amount in block 1",
     "Watch which blocks turn red, and note that it is every one from block 1 onwards",
     "Press Start over and explain why re-mining one block would not repair the rest"
    ]
   },
   "apps": [
    "Certificate Transparency logs use Merkle trees without any coin",
    "Git links versions of code by hash",
    "Some supply chains share records among rival firms this way"
   ],
   "summary": "A blockchain links batches of records by hash so that edits are visible, and uses consensus and many copies to make them costly. It suits shared records with no trusted referee, and few other jobs.",
   "take": [
    "Each block fingerprints the one before",
    "Merkle trees give short proofs",
    "Unchangeable does not mean true"
   ],
   "reading": [
    "Haber and Stornetta, How to Time-Stamp a Digital Document, 1991",
    "Bitcoin and Cryptocurrency Technologies, chapter 1",
    "NIST IR 8202, Blockchain Technology Overview"
   ],
   "words": 846,
   "mins": 11
  },
  {
   "n": 53,
   "title": "Bitcoin Cryptography",
   "desc": "Two hash functions, one curve and two signature schemes.",
   "keys": "secp256k1, SHA-256, RIPEMD-160, ECDSA, Schnorr, Taproot",
   "lab": "signature",
   "related": [
    27,
    28,
    54
   ],
   "sections": [
    {
     "h": "Hashing everywhere",
     "t": "Double SHA-256 links blocks, builds Merkle trees and gives transactions their identifiers. SHA-256 followed by RIPEMD-160 shortens public keys to 160 bits for older address types. A checksum in each address, or an error-detecting code in newer ones, catches almost every typing mistake before money is sent."
    },
    {
     "h": "Signing a payment",
     "t": "A private key is a random 256-bit number d. The public key is the point dG on the curve **secp256k1**. To spend, the wallet hashes the details of the transaction and signs the hash. Nodes verify with the public key. The signature covers the outputs, so nobody can redirect the money without breaking it. Until 2021 all signatures used ECDSA."
    },
    {
     "h": "Schnorr and Taproot",
     "t": "In 2021 the Taproot upgrade added **Schnorr** signatures. They have a simple mathematical property: signatures from several people can be combined into one that looks like any other. A payment needing three approvals becomes smaller and more private. Both schemes would fall to a large quantum computer, so developers are studying replacements."
    }
   ],
   "history": [
    {
     "y": "1989",
     "t": "Claus Schnorr publishes his signature scheme, later patented."
    },
    {
     "y": "2008",
     "t": "The Schnorr patent expires, just before Bitcoin's release."
    },
    {
     "y": "2017",
     "t": "Segregated Witness moves signatures to a separate part of each transaction."
    },
    {
     "y": "2021",
     "t": "Taproot activates in November and brings Schnorr signatures."
    }
   ],
   "terms": [
    {
     "t": "secp256k1",
     "d": "The elliptic curve on which Bitcoin's keys are defined."
    },
    {
     "t": "Double SHA-256",
     "d": "Applying SHA-256 twice, used for block and transaction hashes."
    },
    {
     "t": "Schnorr signature",
     "d": "A signature scheme whose signatures can be combined."
    },
    {
     "t": "Checksum",
     "d": "Extra digits that reveal typing errors."
    }
   ],
   "check": [
    {
     "q": "If nothing is encrypted, what keeps money safe?",
     "a": "Only the holder of the private key can make a valid signature."
    },
    {
     "q": "What would happen if two people generated the same private key?",
     "a": "Both could spend the coins. With 256 random bits the chance is negligible, provided the random source is good."
    }
   ],
   "quiz": [
    {
     "q": "What does Bitcoin use cryptography for?",
     "a": "Proof of ownership and integrity",
     "w": [
      "Hiding who paid and how much",
      "Encrypting blocks",
      "Compressing the ledger"
     ],
     "why": "All payments are readable by anyone."
    },
    {
     "q": "A public key is",
     "a": "the point dG",
     "w": [
      "the number d",
      "the address checksum",
      "the block hash"
     ],
     "why": "The private number multiplies the base point."
    },
    {
     "q": "Why does the signature cover the outputs?",
     "a": "So nobody can redirect the payment",
     "w": [
      "So the amount stays hidden from miners",
      "To hide the amount",
      "To speed up mining"
     ],
     "why": "Changing the recipient breaks the signature."
    },
    {
     "q": "What can Schnorr signatures do that suits group wallets?",
     "a": "Combine several signatures into one",
     "w": [
      "Hide the amount being paid",
      "Work without keys",
      "Resist quantum computers"
     ],
     "why": "The combined one looks like a single signature."
    },
    {
     "q": "What catches a mistyped address?",
     "a": "A checksum or error-detecting code",
     "w": [
      "The nodes, which know every owner",
      "The recipient",
      "A password"
     ],
     "why": "The wallet refuses an address that fails it."
    }
   ],
   "practice": [
    {
     "q": "A wallet uses Math.random to make keys. Why is that a disaster?",
     "a": "The output is predictable, so an attacker can recreate the private keys and take the coins."
    },
    {
     "q": "A four-byte checksum misses a random error with what chance?",
     "a": "1 in 2³², about 1 in 4.3 billion."
    }
   ],
   "scene": {
    "n": [
     [
      "d",
      "key",
      0.4,
      0,
      "Private number d",
      "256 random bits."
     ],
     [
      "p",
      "curve",
      5,
      0,
      "Public point dG",
      "Computed from d on secp256k1."
     ],
     [
      "h",
      "finger",
      9.6,
      0,
      "Address",
      "A short hash of the public key."
     ],
     [
      "t",
      "signed",
      5,
      3.2,
      "Transaction",
      "Pay 0.5 to Ravi, signed with d."
     ],
     [
      "n",
      "net",
      9.6,
      3.2,
      "Nodes",
      "Check the signature."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "d",
        "t": "p",
        "k": "open",
        "l": "d x G"
       }
      ],
      "One way down",
      "From the number to the point is quick. Nobody knows a way back."
     ],
     [
      [
       {
        "f": "p",
        "t": "h",
        "k": "open",
        "l": "hash"
       }
      ],
      "Shorten",
      "Hashing the point gives a compact address with a check against typing errors."
     ],
     [
      [
       {
        "f": "d",
        "t": "t",
        "k": "key",
        "l": "sign"
       }
      ],
      "Approve",
      "The private number signs the fingerprint of this exact payment."
     ],
     [
      [
       {
        "f": "t",
        "t": "n",
        "k": "open",
        "l": "payment"
       },
       {
        "f": "p",
        "t": "n",
        "k": "open",
        "l": "public key"
       },
       {
        "f": "n"
       }
      ],
      "Anyone can check",
      "Each node verifies with the public point. Nothing secret was revealed."
     ]
    ]
   },
   "intro": "Bitcoin contains no encryption at all. Nothing in the ledger is hidden. Its *crypto* means signatures and hashes: tools for proving, not for concealing. // That surprises most people, and it explains both why the system can be checked by anyone and why it is not private.",
   "obj": [
    "List where hashing and signing are used",
    "Explain a transaction signature",
    "Say what Schnorr signatures improved"
   ],
   "code": {
    "h": "From secret number to address, older style",
    "t": "private key   d, a random number from 1 to about 1.16 x 10^77\npublic key    P = d x G                        33 bytes, compressed\nshort hash    RIPEMD160(SHA256(P))             20 bytes\nchecksum      first 4 bytes of SHA256(SHA256(version + hash))\naddress       Base58(version + hash + checksum)"
   },
   "demo": {
    "h": "Follow a signature",
    "s": [
     "Open the signature lab and sign the letter",
     "Think of the letter as: pay 0.5 to Ravi",
     "Change the amount on the receiving side and verify",
     "Note that the node would reject it",
     "Write one sentence on why a signature must cover the recipient and not only the amount"
    ]
   },
   "apps": [
    "Hardware wallets sign inside a sealed chip",
    "Shared company wallets need two or three signatures",
    "The same curve is used by Ethereum"
   ],
   "summary": "Bitcoin proves and does not hide. Hashes give identity and order, signatures give ownership, and newer Schnorr signatures make shared control smaller and more private.",
   "take": [
    "There is no encryption in the ledger",
    "Signatures bind the whole payment",
    "Good randomness protects the keys"
   ],
   "reading": [
    "BIP 340, Schnorr Signatures for secp256k1",
    "Mastering Bitcoin, chapters on keys and signatures",
    "Programming Bitcoin by Jimmy Song"
   ],
   "words": 735,
   "mins": 10
  },
  {
   "n": 54,
   "title": "Wallets and Private Keys",
   "desc": "Seed phrases, hot and cold storage, and why a wallet holds no coins.",
   "keys": "wallet, seed phrase, BIP39, hardware wallet, custody, HD wallet",
   "lab": null,
   "related": [
    53,
    55,
    59
   ],
   "sections": [
    {
     "h": "One seed, many keys",
     "t": "Modern wallets begin with 128 or 256 random bits, written as 12 or 24 ordinary words from a list of 2,048. This **seed phrase** produces a tree of keys by repeated hashing. Write down the words and you can rebuild every address on a new device. Anyone else who reads them can do the same."
    },
    {
     "h": "Hot, cold and held by others",
     "t": "A **hot wallet** lives on a phone or computer connected to the internet: convenient and more exposed. **Cold storage** keeps keys offline. A **hardware wallet** signs inside its own chip, so the key never touches the computer. A **custodial** account at an exchange means the exchange holds the keys and you hold a promise. If it fails, as Mt. Gox and FTX did, customers wait in line."
    },
    {
     "h": "How keys are lost",
     "t": "People throw away old drives, forget passwords or die without instructions. Thieves use fake support staff, fake wallet apps and websites that ask you to *verify* your seed phrase. No genuine service ever needs it. For larger sums people use **multisignature** wallets, where for example two of three keys must sign, so no single loss or theft is fatal."
    }
   ],
   "history": [
    {
     "y": "2012",
     "t": "BIP 32 defines wallets that grow many keys from one seed."
    },
    {
     "y": "2013",
     "t": "BIP 39 defines word lists for seed phrases, and James Howells loses a drive holding about 8,000 bitcoin."
    },
    {
     "y": "2014",
     "t": "Mt. Gox, once the largest exchange, collapses with about 850,000 bitcoin missing."
    },
    {
     "y": "2022",
     "t": "The exchange FTX fails and customers cannot withdraw."
    }
   ],
   "terms": [
    {
     "t": "Wallet",
     "d": "Software or a device that stores keys and signs transactions."
    },
    {
     "t": "Seed phrase",
     "d": "Words that encode the master secret from which all wallet keys are derived."
    },
    {
     "t": "Cold storage",
     "d": "Keeping private keys away from any internet-connected device."
    },
    {
     "t": "Multisignature",
     "d": "Requiring signatures from several keys to spend."
    }
   ],
   "check": [
    {
     "q": "If your phone breaks, are the coins gone?",
     "a": "Not if you have the seed phrase. The coins are in the ledger, and a new device can rebuild the keys."
    },
    {
     "q": "What do you own when coins sit at an exchange?",
     "a": "A claim against the exchange. It controls the keys."
    }
   ],
   "quiz": [
    {
     "q": "What does a wallet hold?",
     "a": "Private keys",
     "w": [
      "Coins",
      "Blocks",
      "Miners"
     ],
     "why": "The coins exist only as ledger entries."
    },
    {
     "q": "A website asks for your seed phrase to fix a problem. You should",
     "a": "close it, since it is a theft attempt",
     "w": [
      "type half of it",
      "type it only if the page has a padlock",
      "change the word order"
     ],
     "why": "Anyone with the phrase takes everything."
    },
    {
     "q": "How many random bits are in a 12-word phrase?",
     "a": "128",
     "w": [
      "12",
      "2,048",
      "132"
     ],
     "why": "The remaining 4 bits are a checksum."
    },
    {
     "q": "What does a two-of-three multisignature wallet survive?",
     "a": "The loss or theft of any one key",
     "w": [
      "The loss of all the keys",
      "A forgotten address",
      "An exchange that closes without warning"
     ],
     "why": "Two remaining keys can still spend."
    },
    {
     "q": "What does a hardware wallet keep away from your computer?",
     "a": "The private key",
     "w": [
      "The address",
      "The balance",
      "The price"
     ],
     "why": "Signing happens inside the device."
    }
   ],
   "practice": [
    {
     "q": "You find a USB stick labelled *wallet backup* on the street. What is the danger to you?",
     "a": "It may carry malware. Do not plug it in, and hand it to lost property."
    },
    {
     "q": "Explain *not your keys, not your coins* in one sentence.",
     "a": "Whoever holds the private keys can spend, so coins at an exchange are only as safe as the exchange."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "dice",
      0.4,
      0,
      "Random seed",
      "128 random bits."
     ],
     [
      "w",
      "list",
      3.8,
      0,
      "Twelve words",
      "The same bits in readable form."
     ],
     [
      "k",
      "key",
      7.2,
      0,
      "Key tree",
      "Thousands of keys from one seed."
     ],
     [
      "l",
      "block",
      10,
      1.6,
      "Public ledger",
      "Where the coins are recorded."
     ],
     [
      "t",
      "spy",
      3.8,
      3.4,
      "Fake support",
      "Please verify your twelve words."
     ],
     [
      "h",
      "chip",
      7.2,
      3.4,
      "Hardware wallet",
      "Signs without showing the key."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "w",
        "k": "open",
        "l": "encode"
       }
      ],
      "Words from chance",
      "Random bits are written as twelve words that you can copy onto paper."
     ],
     [
      [
       {
        "f": "w",
        "t": "k",
        "k": "key",
        "l": "derive"
       }
      ],
      "Grow the keys",
      "Hashing the seed over and over gives every key you will need."
     ],
     [
      [
       {
        "f": "k",
        "t": "h",
        "k": "key",
        "l": "stored"
       },
       {
        "f": "h",
        "t": "l",
        "k": "open",
        "l": "signature"
       }
      ],
      "Spend without exposing",
      "The device signs inside. Only the signature comes out."
     ],
     [
      [
       {
        "f": "w",
        "t": "t",
        "k": "bad",
        "l": "twelve words"
       },
       {
        "f": "t",
        "t": "l",
        "k": "bad",
        "l": "spend all"
       }
      ],
      "The usual theft",
      "No code was broken. Someone was asked nicely for the words."
     ]
    ]
   },
   "intro": "A Bitcoin wallet is badly named. There are no coins inside. The coins are entries in the public ledger. A wallet holds *keys*, and a key is only a very large number. // Whoever knows the number controls the coins. There is no reset link and no help desk that can override it. Most losses begin with misunderstanding this.",
   "obj": [
    "Explain what a wallet stores",
    "Describe how a seed phrase makes many keys",
    "Compare storage choices"
   ],
   "code": {
    "h": "Counting seed phrases",
    "t": "12 words = 128 random bits + 4 checksum bits\n2^128 = 340,282,366,920,938,463,463,374,607,431,768,211,456 seeds\n24 words = 256 random bits + 8 checksum bits\nGuessing is hopeless. Asking you for the words is not."
   },
   "demo": {
    "h": "Plan a safe backup, on paper only",
    "s": [
     "Write twelve random dictionary words as a practice phrase, never a real one",
     "Decide on two places to keep copies that would not burn or flood together",
     "Decide who should find them if you cannot, and how they would know",
     "List three ways a stranger could trick you into revealing them",
     "Destroy the practice sheet"
    ]
   },
   "apps": [
    "Hardware wallets protect keys from infected computers",
    "Funds use multisignature rules across several offices",
    "Investigators seize coins by obtaining the keys or phrase"
   ],
   "summary": "A wallet stores keys derived from one seed. Control and responsibility go together: offline storage, careful backups and shared approval reduce loss, and nobody genuine ever asks for the seed.",
   "take": [
    "Keys and not coins are what you store",
    "Guard the seed phrase from fire and from strangers",
    "An exchange balance is a promise"
   ],
   "reading": [
    "BIP 39, Mnemonic code for generating deterministic keys",
    "Mastering Bitcoin, chapter on wallets",
    "Reports of the Mt. Gox bankruptcy trustee"
   ],
   "words": 832,
   "mins": 10
  },
  {
   "n": 55,
   "title": "Bitcoin Transactions",
   "desc": "Inputs, outputs, change and fees: how a payment is really built.",
   "keys": "UTXO, input, output, change, fee, mempool, confirmation",
   "lab": "blockchain",
   "related": [
    51,
    54,
    56
   ],
   "sections": [
    {
     "h": "Inputs and outputs",
     "t": "Each **input** points to an earlier output and proves the right to spend it, usually with a signature. Each **output** states an amount and the condition for spending it. Asha has outputs of 0.4 and 0.3 and wants to pay 0.5. She uses both as inputs and makes two outputs: 0.5 to Ravi and 0.199 back to herself."
    },
    {
     "h": "Where is the fee?",
     "t": "Inputs total 0.7 and outputs total 0.699. The missing 0.001 is the **fee**, taken by the miner. It is never written down as a separate line. Fees depend on the size of the transaction in bytes and not on the amount, so moving a fortune can cost the same as buying a coffee. If a wallet forgets the change output, the rest becomes a giant fee, and that has happened."
    },
    {
     "h": "Waiting for certainty",
     "t": "A new payment spreads to nodes, which check it and hold it in the **mempool**. Miners tend to choose those that pay the most for each byte. Once in a block it has one **confirmation**, and each new block adds another. Six confirmations, about an hour, is a common standard for large sums, because rewriting six blocks is so expensive."
    }
   ],
   "history": [
    {
     "y": "2009",
     "t": "Satoshi Nakamoto sends 10 bitcoin to Hal Finney in the first person-to-person payment."
    },
    {
     "y": "2010",
     "t": "A bug lets someone create 184 billion bitcoin, and the network corrects it within hours."
    },
    {
     "y": "2017",
     "t": "A surge in demand pushes typical fees above 50 dollars for a time in December."
    },
    {
     "y": "2018",
     "t": "The Lightning Network begins carrying small payments outside the main chain."
    }
   ],
   "terms": [
    {
     "t": "UTXO",
     "d": "An unspent transaction output, a chunk of value waiting to be used whole."
    },
    {
     "t": "Change output",
     "d": "An output that returns the remainder to the sender."
    },
    {
     "t": "Mempool",
     "d": "The set of valid transactions waiting to be included in a block."
    },
    {
     "t": "Confirmation",
     "d": "Each block added since, and including, the one that holds a transaction."
    }
   ],
   "check": [
    {
     "q": "Why do wallets use a new address for change?",
     "a": "Reusing one address makes it easier for others to link your payments."
    },
    {
     "q": "Can a payment with a low fee fail?",
     "a": "It may wait a long time and eventually be dropped from mempools. The coins then remain unspent."
    }
   ],
   "quiz": [
    {
     "q": "Inputs total 2.0 and outputs total 1.98. The fee is",
     "a": "0.02",
     "w": [
      "1.98",
      "0.2",
      "0"
     ],
     "why": "It is the difference between the two."
    },
    {
     "q": "Why does Asha receive change?",
     "a": "Outputs must be spent whole",
     "w": [
      "The network gives refunds",
      "Ravi returns it",
      "Fees are repaid"
     ],
     "why": "Whatever she does not send to herself is lost as a fee."
    },
    {
     "q": "What decides the usual size of a fee?",
     "a": "The transaction's size in bytes and the demand for space",
     "w": [
      "The amount sent",
      "The amount of money being sent and the distance it has to travel",
      "The recipient"
     ],
     "why": "Miners sell limited space."
    },
    {
     "q": "What does six confirmations mean?",
     "a": "The payment's block and five more after it",
     "w": [
      "Six people approved",
      "Six hours passed",
      "Six separate miners have signed the payment"
     ],
     "why": "Each block makes reversal more costly."
    },
    {
     "q": "What is the mempool?",
     "a": "Waiting valid transactions",
     "w": [
      "Payments refused by the miners",
      "A list of owners",
      "Deleted blocks"
     ],
     "why": "Each node keeps its own version."
    }
   ],
   "practice": [
    {
     "q": "Ravi has outputs of 1.0, 0.6 and 0.05. He pays 1.2 with a fee of 0.01. Show one solution.",
     "a": "Inputs 1.0 + 0.6 = 1.6. Outputs: 1.2 to the seller and 0.39 change. The fee is 0.01."
    },
    {
     "q": "A transaction has inputs of 5 and one output of 0.5. What probably went wrong?",
     "a": "The change output was forgotten, so 4.5 went to the miner as a fee."
    }
   ],
   "scene": {
    "n": [
     [
      "x",
      "coin",
      0.4,
      0,
      "Coin 0.4",
      "An earlier output owned by Asha."
     ],
     [
      "y",
      "coin",
      0.4,
      3.2,
      "Coin 0.3",
      "Another earlier output."
     ],
     [
      "t",
      "signed",
      4.4,
      1.6,
      "Transaction",
      "Signed by Asha."
     ],
     [
      "r",
      "person",
      8.2,
      0,
      "Ravi 0.5",
      "A new output."
     ],
     [
      "c",
      "woman",
      8.2,
      3.2,
      "Change 0.199",
      "Back to Asha at a new address."
     ],
     [
      "m",
      "gear",
      10,
      1.6,
      "Miner 0.001",
      "Whatever is not assigned."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "x",
        "t": "t",
        "k": "open",
        "l": "0.4"
       },
       {
        "f": "y",
        "t": "t",
        "k": "open",
        "l": "0.3"
       }
      ],
      "Gather inputs",
      "Neither coin is enough alone, so both go in whole."
     ],
     [
      [
       {
        "f": "t",
        "t": "r",
        "k": "open",
        "l": "0.5"
       }
      ],
      "Pay",
      "One output is locked to Ravi's key."
     ],
     [
      [
       {
        "f": "t",
        "t": "c",
        "k": "open",
        "l": "0.199"
       }
      ],
      "Take the change",
      "The rest returns to Asha as a brand new output."
     ],
     [
      [
       {
        "f": "t",
        "t": "m",
        "k": "open",
        "l": "0.001"
       }
      ],
      "The leftover",
      "Inputs minus outputs. No line in the payment says fee."
     ]
    ]
   },
   "intro": "Paying in Bitcoin is like paying with sealed envelopes of cash. You cannot open an envelope and take out part of it. You hand over a whole one, and receive a new envelope back as change. // Your balance is simply the total of the envelopes that your keys can open. The technical name for one is an **unspent transaction output**, or UTXO.",
   "obj": [
    "Read inputs, outputs and change",
    "Calculate a fee",
    "Explain confirmations"
   ],
   "code": {
    "h": "A payment written out",
    "t": "inputs                          outputs\n  0.400  from an earlier sale     0.500  to Ravi\n  0.300  from salary              0.199  change, to a new address of Asha's\n  -----                           -----\n  0.700                           0.699\nfee = 0.700 - 0.699 = 0.001"
   },
   "demo": {
    "h": "Pay with envelopes",
    "s": [
     "Make paper envelopes marked 5, 3 and 2",
     "Pay a friend 6 by handing over whole envelopes only",
     "Have a third person act as the network, destroy the ones used and write new ones, including your change",
     "Take 1 as a fee, and check that the totals agree",
     "Try to spend a destroyed envelope and see it refused"
    ]
   },
   "apps": [
    "Merchants wait for more confirmations on expensive goods",
    "Payment processors batch many payments into one transaction to save fees",
    "Lightning channels settle thousands of small payments with two on-chain transactions"
   ],
   "summary": "A Bitcoin payment consumes whole earlier outputs and creates new ones, including change. The fee is the difference, and confidence grows with every block added on top.",
   "take": [
    "Balances are sums of unspent outputs",
    "The fee is what you do not assign",
    "More confirmations mean more certainty"
   ],
   "reading": [
    "Mastering Bitcoin, chapter on transactions",
    "Bitcoin Developer Guide: Transactions",
    "Learn Me a Bitcoin by Greg Walker"
   ],
   "words": 827,
   "mins": 10
  },
  {
   "n": 56,
   "title": "Mining",
   "desc": "Proof of Work: a lottery in which tickets are hashes.",
   "keys": "mining, proof of work, nonce, difficulty, hash rate, energy",
   "lab": "blockchain",
   "related": [
    28,
    51,
    57
   ],
   "sections": [
    {
     "h": "The lottery",
     "t": "A block is valid only if its header's double SHA-256 hash is below a **target**. Hashes behave like random numbers, so the only method is trying different **nonces**. A lower target means a longer wait. The winner publishes the block, collects the reward and the fees, and everyone starts on the next one."
    },
    {
     "h": "Self-adjusting difficulty",
     "t": "Every 2,016 blocks, about two weeks, each node recalculates the target so blocks keep coming about ten minutes apart. If miners double their machines, blocks arrive faster for a while and then the difficulty rises. So more equipment does not create more bitcoin. It makes the chain costlier to attack."
    },
    {
     "h": "Security and its price",
     "t": "To rewrite a payment, an attacker must redo the work for its block and all later ones, and overtake the honest network. With most of the computing power this is possible, which is called a **51% attack**, and it has struck smaller coins. Security therefore comes from continuous spending on electricity. Cambridge researchers have put Bitcoin's use above 100 terawatt-hours a year, similar to a medium-sized country. Whether that is worthwhile is a question of values as well as engineering."
    }
   ],
   "history": [
    {
     "y": "1993",
     "t": "Dwork and Naor propose computational puzzles to fight junk mail."
    },
    {
     "y": "2009",
     "t": "The first miners use ordinary computer processors."
    },
    {
     "y": "2013",
     "t": "Specialised ASIC chips take over from graphics cards."
    },
    {
     "y": "2021",
     "t": "China bans mining and the network's hash rate falls by about half for a time."
    }
   ],
   "terms": [
    {
     "t": "Proof of work",
     "d": "Evidence that a certain amount of computing was spent."
    },
    {
     "t": "Target",
     "d": "The value a block's hash must be below to be valid."
    },
    {
     "t": "Difficulty",
     "d": "A measure of how hard it is to find a valid hash, adjusted every 2,016 blocks."
    },
    {
     "t": "51% attack",
     "d": "Rewriting recent history by controlling most of the mining power."
    }
   ],
   "check": [
    {
     "q": "Why can miners not work ahead?",
     "a": "Each header includes the previous block's hash, which is unknown until that block is found."
    },
    {
     "q": "Is a hash with many leading zeros useful for anything else?",
     "a": "No. Its only meaning is that finding it took work."
    }
   ],
   "quiz": [
    {
     "q": "What are miners searching for?",
     "a": "A nonce that gives a hash below the target",
     "w": [
      "The private key of the previous winner",
      "A user's private key",
      "A shorter block"
     ],
     "why": "Only trial and error works."
    },
    {
     "q": "If computing power doubles, what follows after adjustment?",
     "a": "Difficulty rises and the pace returns to about ten minutes",
     "w": [
      "Twice as many coins are made",
      "Blocks take five minutes for ever",
      "Twice as many coins are created until the next halving"
     ],
     "why": "The schedule of new coins stays fixed."
    },
    {
     "q": "How much harder is one extra leading hex zero?",
     "a": "16 times",
     "w": [
      "2 times",
      "10 times",
      "256 times"
     ],
     "why": "Each hex digit has 16 values."
    },
    {
     "q": "What could a majority attacker do?",
     "a": "Reverse their own recent payments",
     "w": [
      "Spend other people's coins",
      "Create unlimited coins",
      "Take coins from any wallet they choose"
     ],
     "why": "They still cannot forge signatures or break the rules."
    },
    {
     "q": "How long does it take others to check a winning block's hash?",
     "a": "An instant",
     "w": [
      "Ten minutes",
      "Two weeks",
      "An hour"
     ],
     "why": "They compute the hash once."
    }
   ],
   "practice": [
    {
     "q": "With 4 leading hex zeros, how many tries are expected on average?",
     "a": "16⁴ = 65,536."
    },
    {
     "q": "At a million hashes a second, how long would 8 hex zeros take on average?",
     "a": "16⁸ is about 4.29 billion, so about 4,295 seconds, or 72 minutes."
    }
   ],
   "scene": {
    "n": [
     [
      "b",
      "block",
      0.4,
      1.4,
      "Candidate block",
      "Payments waiting to be sealed."
     ],
     [
      "n",
      "dice",
      3.8,
      3.4,
      "Nonce",
      "The only part the miner is free to change at will."
     ],
     [
      "h",
      "funnel",
      5,
      0,
      "Double SHA-256",
      "Gives a random-looking number."
     ],
     [
      "t",
      "scale",
      9.6,
      0,
      "Target",
      "Is the hash small enough?"
     ],
     [
      "w",
      "net",
      9.6,
      3.3,
      "Network",
      "Checks in an instant."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "b",
        "t": "h",
        "k": "open",
        "l": "block"
       },
       {
        "f": "n",
        "t": "h",
        "k": "open",
        "l": "nonce 1"
       }
      ],
      "Buy a ticket",
      "The block and a guess are hashed together."
     ],
     [
      [
       {
        "f": "h",
        "t": "t",
        "k": "bad",
        "l": "8f3a..."
       }
      ],
      "Too big",
      "The hash is above the target. Throw it away."
     ],
     [
      [
       {
        "f": "n",
        "t": "h",
        "k": "open",
        "l": "nonce 2"
       },
       {
        "f": "h",
        "t": "t",
        "k": "bad",
        "l": "c02e..."
       },
       {
        "f": "n",
        "t": "h",
        "k": "open",
        "l": "nonce 3"
       }
      ],
      "Again and again",
      "There is no shortcut. The whole network makes hundreds of quintillions of tries each second."
     ],
     [
      [
       {
        "f": "h",
        "t": "t",
        "k": "open",
        "l": "0000a7..."
       },
       {
        "f": "t",
        "t": "w",
        "k": "open",
        "l": "winner"
       },
       {
        "f": "w"
       }
      ],
      "Found",
      "Everyone checks it with a single hash. The next race begins at once."
     ]
    ]
   },
   "intro": "Mining is often described as solving complex mathematical problems. It is nothing so clever. A miner guesses a number, hashes the block and looks at whether the result is small enough. If not, guess again, hundreds of quintillions of times each second across the network. // The work is pointless on purpose. Its only value is that it was expensive and that anyone can check it at once.",
   "obj": [
    "Explain target, nonce and difficulty",
    "Say why work protects history",
    "Discuss energy use fairly"
   ],
   "code": {
    "h": "Mine a small block",
    "t": "function mine(data, zeros) {\n  let nonce = 0, hash;\n  do { hash = sha256(data + nonce++); }\n  while (!hash.startsWith(\"0\".repeat(zeros)));\n  return { nonce: nonce - 1, hash };\n}\n// each extra zero in hex makes the search 16 times longer\n// 3 zeros: about 4,096 tries    6 zeros: about 16.8 million"
   },
   "demo": {
    "h": "Mine with dice",
    "s": [
     "Agree on a target: two dice must total 3 or less",
     "Each player rolls until someone succeeds and shouts",
     "Count the total rolls used by everyone",
     "Change the target to 2 and play again",
     "Notice that checking a win takes one glance, however long the search took"
    ]
   },
   "apps": [
    "Proof of work was first proposed against spam",
    "Some login pages use a light version to slow down bots",
    "Mines are sometimes placed near surplus hydro or gas power"
   ],
   "summary": "Mining is a public lottery won by computing effort. It chooses who adds the next block and makes history costly to rewrite, in return for heavy use of energy.",
   "take": [
    "Guess, hash, compare, repeat",
    "Difficulty keeps the pace steady",
    "Security is paid for with energy"
   ],
   "reading": [
    "Bitcoin: A Peer-to-Peer Electronic Cash System, section 4",
    "Cambridge Bitcoin Electricity Consumption Index",
    "Dwork and Naor, Pricing via Processing, 1993"
   ],
   "words": 822,
   "mins": 10
  },
  {
   "n": 57,
   "title": "Consensus Mechanisms",
   "desc": "How strangers agree: Proof of Work, Proof of Stake and voting among known members.",
   "keys": "consensus, proof of stake, validator, slashing, Byzantine, finality",
   "lab": null,
   "related": [
    52,
    56,
    58
   ],
   "sections": [
    {
     "h": "What needs solving",
     "t": "On an open network anybody can create a million fake identities, a **Sybil attack**. So counting heads is useless. Votes must be tied to something scarce. Proof of work ties them to computing and electricity. Proof of stake ties them to coins that are locked up and can be taken away."
    },
    {
     "h": "Proof of stake",
     "t": "Validators deposit coins. The protocol picks one at random to propose a block, and others vote on it. Honest work earns a small reward. Signing two conflicting blocks is provable, and part of the deposit is destroyed, a penalty called **slashing**. Ethereum changed over in September 2022 and cut its electricity use by more than 99%. Critics worry that large holders and staking services gain influence."
    },
    {
     "h": "Voting among known members",
     "t": "If the members are known, such as twenty banks, classical **Byzantine fault tolerant** voting works. With 3f + 1 members it survives f traitors, so 4 members tolerate 1. It gives **finality**: once agreed, a block cannot be undone. Proof of work gives only growing probability. The choice depends on whether membership is open, how fast you need certainty and how much cost you accept."
    }
   ],
   "history": [
    {
     "y": "1982",
     "t": "Lamport, Shostak and Pease publish The Byzantine Generals Problem."
    },
    {
     "y": "1999",
     "t": "Castro and Liskov present a practical fault-tolerant voting protocol."
    },
    {
     "y": "2012",
     "t": "Peercoin introduces proof of stake to a live network."
    },
    {
     "y": "2022",
     "t": "Ethereum completes the Merge from proof of work to proof of stake."
    }
   ],
   "terms": [
    {
     "t": "Consensus",
     "d": "The process by which separate computers agree on one shared state."
    },
    {
     "t": "Byzantine fault",
     "d": "A failure in which a member behaves arbitrarily, or even maliciously."
    },
    {
     "t": "Validator",
     "d": "A participant in proof of stake who proposes and votes on blocks."
    },
    {
     "t": "Slashing",
     "d": "Destroying part of a validator's deposit for provable misconduct."
    }
   ],
   "check": [
    {
     "q": "Why not give one vote to each computer?",
     "a": "One attacker could pretend to be a million computers."
    },
    {
     "q": "What is finality?",
     "a": "The point at which a block can no longer be reversed under the rules."
    }
   ],
   "quiz": [
    {
     "q": "What is a Sybil attack?",
     "a": "Creating many fake identities to gain votes",
     "w": [
      "Stealing a seed phrase",
      "Buying enough coins to control the price",
      "Overloading a website"
     ],
     "why": "Scarce resources are used to prevent it."
    },
    {
     "q": "In proof of stake, cheating is punished by",
     "a": "losing part of a deposit",
     "w": [
      "a higher electricity bill",
      "a slower computer",
      "a ban on email"
     ],
     "why": "Conflicting signatures are the evidence."
    },
    {
     "q": "With 10 members, how many traitors can classical voting survive?",
     "a": "3",
     "w": [
      "5",
      "9",
      "4"
     ],
     "why": "10 = 3 × 3 + 1."
    },
    {
     "q": "What did Ethereum's Merge change most?",
     "a": "Its energy use, by over 99%",
     "w": [
      "Its programming language",
      "The number of coins held",
      "Its name"
     ],
     "why": "Mining was replaced by staking."
    },
    {
     "q": "Which system gives probability and not strict finality?",
     "a": "Proof of work",
     "w": [
      "Known-member voting",
      "A bank's database",
      "A signed contract"
     ],
     "why": "A longer chain could in theory appear."
    }
   ],
   "practice": [
    {
     "q": "A network has 7 known members. How many faulty ones can it tolerate?",
     "a": "Two, since 7 = 3 × 2 + 1."
    },
    {
     "q": "Give one argument for each side in the debate between work and stake.",
     "a": "Work ties security to a physical cost outside the system. Stake saves energy and can punish cheats directly. Critics of each point to waste and to the influence of the wealthy."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "person",
      5,
      0,
      "Proposer",
      "Chosen at random for this turn."
     ],
     [
      "a",
      "woman",
      0.4,
      1.7,
      "Validator A",
      "Deposited coins."
     ],
     [
      "b",
      "person",
      9.6,
      1.7,
      "Validator B",
      "Deposited coins."
     ],
     [
      "x",
      "spy",
      1.8,
      3.8,
      "Validator X",
      "Wants two histories at once."
     ],
     [
      "c",
      "block",
      6.6,
      3.8,
      "Next block",
      "Final when two thirds agree."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "a",
        "k": "open",
        "l": "block"
       },
       {
        "f": "p",
        "t": "b",
        "k": "open",
        "l": "block"
       },
       {
        "f": "p",
        "t": "x",
        "k": "open",
        "l": "block"
       }
      ],
      "Propose",
      "One validator suggests the next block."
     ],
     [
      [
       {
        "f": "a",
        "t": "c",
        "k": "open",
        "l": "vote"
       },
       {
        "f": "b",
        "t": "c",
        "k": "open",
        "l": "vote"
       }
      ],
      "Vote",
      "Others check it and sign their approval. Votes count by size of deposit."
     ],
     [
      [
       {
        "f": "x",
        "t": "a",
        "k": "bad",
        "l": "version 1"
       },
       {
        "f": "x",
        "t": "b",
        "k": "bad",
        "l": "version 2"
       }
      ],
      "Cheat",
      "X signs two conflicting blocks, hoping to profit from the confusion."
     ],
     [
      [
       {
        "f": "a",
        "t": "x",
        "k": "open",
        "l": "proof"
       },
       {
        "f": "x"
       }
      ],
      "Slashed",
      "The two signatures are the evidence. X loses part of the deposit and is removed."
     ]
    ]
   },
   "intro": "Several generals surround a city. They must attack together or not at all, they can only send messengers, and some of the generals may be traitors. How can the loyal ones agree? // Computer scientists call this the **Byzantine generals problem**. Every blockchain is an answer to it, and the answers differ in who may vote and what cheating costs.",
   "obj": [
    "State the Byzantine generals problem",
    "Compare proof of work with proof of stake",
    "Explain finality and slashing"
   ],
   "code": {
    "h": "Side by side",
    "t": "                proof of work      proof of stake     known-member voting\nwho may join    anyone, machines   anyone, deposit    invited only\ncost of cheat   wasted power       deposit destroyed  expulsion, lawsuits\ncertainty       grows per block    minutes            seconds\nenergy          very high          low                low\nfault limit     < half of power    < one third        < one third"
   },
   "demo": {
    "h": "Play the generals",
    "s": [
     "Seat four players and secretly make one the traitor",
     "Each writes ATTACK or RETREAT and passes a note to every other player; the traitor may send different notes",
     "Players then share what they received",
     "Each follows the majority",
     "Repeat with three players and one traitor, and see agreement fail"
    ]
   },
   "apps": [
    "Ethereum settles tokens and contracts under proof of stake",
    "Aircraft control systems use fault-tolerant voting among computers",
    "Bank networks use known-member chains for settlement trials"
   ],
   "summary": "Consensus lets strangers share one history by tying influence to something scarce or to known identities. Each method trades openness, speed, energy and certainty differently.",
   "take": [
    "Heads cannot be counted on an open network",
    "Work burns power and stake risks a deposit",
    "Finality can be absolute or gradual"
   ],
   "reading": [
    "Lamport, Shostak and Pease, The Byzantine Generals Problem, 1982",
    "ethereum.org, Proof-of-stake",
    "Castro and Liskov, Practical Byzantine Fault Tolerance, 1999"
   ],
   "words": 789,
   "mins": 10
  },
  {
   "n": 58,
   "title": "Smart Contracts",
   "desc": "Programs that hold money and run exactly as written, bugs included.",
   "keys": "smart contract, Ethereum, Solidity, reentrancy, DAO, oracle, gas",
   "lab": null,
   "related": [
    57,
    59,
    60
   ],
   "sections": [
    {
     "h": "How they run",
     "t": "A contract is a program stored at an address, with its own balance and memory. Anyone can call its functions with a transaction. Every node runs the same code and must reach the same result. Each step costs a fee called **gas**, which stops endless loops. After deployment the code normally cannot be changed."
    },
    {
     "h": "When code is wrong",
     "t": "In 2016 a fund named The DAO sent out money *before* recording that it had done so. An attacker's contract called back in the middle and withdrew again and again, a bug known as **reentrancy**. About 3.6 million ether was taken. The community argued, then rewrote the ledger to return it, and those who refused continued as Ethereum Classic. The safe order is checks, then updates, then payments."
    },
    {
     "h": "Edges of the machine",
     "t": "A contract cannot see the outside world. It needs an **oracle**, a service that feeds in facts such as prices, and a false feed gives false results. Upgradable contracts let owners fix bugs and also let them change the rules. A court may not agree that code settles everything. Audits help and do not guarantee."
    }
   ],
   "history": [
    {
     "y": "1994",
     "t": "Nick Szabo coins the term smart contract."
    },
    {
     "y": "2015",
     "t": "Ethereum launches with a general programming language for contracts."
    },
    {
     "y": "2016",
     "t": "The DAO is drained through reentrancy."
    },
    {
     "y": "2022",
     "t": "The Ronin bridge loses over 600 million dollars after validator keys are stolen."
    }
   ],
   "terms": [
    {
     "t": "Smart contract",
     "d": "A program on a blockchain that holds value and runs when called."
    },
    {
     "t": "Gas",
     "d": "The fee paid for each step of computation."
    },
    {
     "t": "Reentrancy",
     "d": "A bug where a contract is called again before it has finished updating its records."
    },
    {
     "t": "Oracle",
     "d": "A service that supplies outside information to a contract."
    }
   ],
   "check": [
    {
     "q": "Why does every node run the same code?",
     "a": "So that all of them agree on the result without trusting whoever ran it."
    },
    {
     "q": "Does being unchangeable make a contract safe?",
     "a": "It protects against later interference, and it also freezes any bugs in place."
    }
   ],
   "quiz": [
    {
     "q": "What does gas prevent?",
     "a": "Programs that run for ever",
     "w": [
      "Theft of keys",
      "Slow networks",
      "Theft of a user's private keys"
     ],
     "why": "Each step costs money, so loops must end."
    },
    {
     "q": "What is the safe order inside a withdrawal?",
     "a": "Check, update the record, then pay",
     "w": [
      "Pay, update, check",
      "Pay, then check",
      "Pay, check that it arrived, then update"
     ],
     "why": "A second call then finds a balance of zero."
    },
    {
     "q": "Why do contracts need oracles?",
     "a": "They cannot see outside data by themselves",
     "w": [
      "They need a judge to approve each payment",
      "To encrypt code",
      "To mine blocks"
     ],
     "why": "Prices, weather and scores must be supplied."
    },
    {
     "q": "What followed The DAO theft?",
     "a": "A split into Ethereum and Ethereum Classic",
     "w": [
      "The bug was judged legal and nothing was changed",
      "All contracts were banned",
      "The attacker was refunded"
     ],
     "why": "The community disagreed about reversing it."
    },
    {
     "q": "An upgradable contract means that",
     "a": "someone can change the rules later",
     "w": [
      "its code has already been audited",
      "it is always safer",
      "it needs no audit"
     ],
     "why": "You must trust whoever holds that power."
    }
   ],
   "practice": [
    {
     "q": "A betting contract uses one website as its source for match results. Name the weakness and an improvement.",
     "a": "One source can be wrong or bribed. Use several independent sources and take the majority, with a delay for disputes."
    },
    {
     "q": "A withdrawal function pays 10 before setting the balance to 0. An attacker re-enters four times. How much leaves?",
     "a": "50 in all: the first payment and four more, all drawn against the same recorded 10."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "woman",
      0.4,
      0,
      "Saver",
      "Deposited 10."
     ],
     [
      "c",
      "gear",
      5,
      1.5,
      "Contract",
      "Holds 100 from many people."
     ],
     [
      "l",
      "book",
      9.6,
      0,
      "Balance list",
      "Asha: 10."
     ],
     [
      "x",
      "spy",
      0.4,
      3.5,
      "Attack contract",
      "Calls back before the list is updated."
     ],
     [
      "p",
      "coin",
      9.6,
      3.5,
      "Pool",
      "Everyone's money."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "u",
        "t": "c",
        "k": "open",
        "l": "withdraw"
       },
       {
        "f": "c",
        "t": "l",
        "k": "open",
        "l": "10 left?"
       },
       {
        "f": "c",
        "t": "u",
        "k": "open",
        "l": "10"
       }
      ],
      "An honest withdrawal",
      "The contract checks the list and pays."
     ],
     [
      [
       {
        "f": "x",
        "t": "c",
        "k": "bad",
        "l": "withdraw"
       },
       {
        "f": "c",
        "t": "x",
        "k": "bad",
        "l": "10"
       }
      ],
      "A strange customer",
      "The unsafe version pays first and plans to update the list afterwards."
     ],
     [
      [
       {
        "f": "x",
        "t": "c",
        "k": "bad",
        "l": "withdraw again"
       },
       {
        "f": "c",
        "t": "x",
        "k": "bad",
        "l": "10"
       },
       {
        "f": "x",
        "t": "c",
        "k": "bad",
        "l": "and again"
       }
      ],
      "Back through the door",
      "The payment triggers the attacker's code, which calls again. The list still says 10."
     ],
     [
      [
       {
        "f": "c",
        "t": "l",
        "k": "open",
        "l": "set to 0"
       },
       {
        "f": "c",
        "t": "x",
        "k": "open",
        "l": "10"
       },
       {
        "f": "x",
        "t": "c",
        "k": "bad",
        "l": "refused"
       }
      ],
      "Reverse the order",
      "Update the list before paying. The second call finds zero."
     ]
    ]
   },
   "intro": "A vending machine is a kind of contract. Put in the coin, press the button, and the machine must deliver. Nobody decides whether you deserve it. A **smart contract** is a vending machine made of code, living on a blockchain. // It does precisely what its code says, which is not always what its author meant. That difference has cost billions.",
   "obj": [
    "Explain how a contract runs on many computers",
    "Describe the reentrancy bug",
    "Say what oracles are for"
   ],
   "code": {
    "h": "The bug and the fix (Solidity)",
    "t": "// Unsafe: pays first, records later\n(bool ok,) = msg.sender.call{value: balance[msg.sender]}(\"\");\nbalance[msg.sender] = 0;\n\n// Safe: records first, pays later\nuint amount = balance[msg.sender];\nbalance[msg.sender] = 0;\n(bool ok,) = msg.sender.call{value: amount}(\"\");\nrequire(ok);"
   },
   "demo": {
    "h": "Be the contract",
    "s": [
     "Write rules on a card for a savings club: who may withdraw, how much and when",
     "Give the card to a friend who must follow it word for word",
     "Others try to get more than their share without breaking the written rules",
     "Fix each gap you find",
     "Count how many versions it takes"
    ]
   },
   "apps": [
    "Stablecoins and lending pools run on contracts",
    "Ticketing trials use them to limit resale prices",
    "Escrow contracts hold a payment until both sides agree"
   ],
   "summary": "Smart contracts move value by code that everyone can check and nobody can bend. That strength makes mistakes permanent, so ordering, oracles and ownership need careful review.",
   "take": [
    "Code does what it says, not what you meant",
    "Record before you pay",
    "Outside facts need a trusted source"
   ],
   "reading": [
    "Mastering Ethereum by Antonopoulos and Wood",
    "SWC Registry, Reentrancy (SWC-107)",
    "Nick Szabo, The Idea of Smart Contracts, 1997"
   ],
   "words": 814,
   "mins": 10
  },
  {
   "n": 59,
   "title": "Blockchain Security",
   "desc": "Threats and vulnerabilities: where the losses really come from.",
   "keys": "exchange hack, bridge, phishing, 51 percent, rug pull, approval scam",
   "lab": "blockchain",
   "related": [
    54,
    56,
    58
   ],
   "sections": [
    {
     "h": "Layer by layer",
     "t": "At the **network** layer, small proof-of-work coins suffer 51% attacks because renting enough power is cheap. At the **contract** layer, bugs and false price feeds drain pools. At the **bridge** layer, contracts that link two chains hold huge deposits guarded by a few keys. At the **service** layer, exchanges lose keys to hackers and insiders. At the **human** layer, people are deceived."
    },
    {
     "h": "Tricks played on people",
     "t": "*Approval scams* ask you to sign a permission that lets a contract take your tokens later. *Address poisoning* sends you a tiny payment from an address that looks like one you use, hoping you copy it from your history. *Rug pulls* sell a new token, then the makers vanish. *Recovery scams* target victims a second time. Investment groups that begin with a friendly wrong-number message are often long, patient frauds."
    },
    {
     "h": "Defences",
     "t": "Users can keep larger sums in cold storage, read what they sign, check whole addresses and remove old approvals. Services can split keys among several people, use hardware modules and limit daily withdrawals. Developers can test, audit and pay for reported bugs. None of this makes the price safe. That is a separate risk, and this course gives no investment advice."
    }
   ],
   "history": [
    {
     "y": "2014",
     "t": "Mt. Gox collapses after years of unnoticed theft."
    },
    {
     "y": "2018",
     "t": "Bitcoin Gold and other small coins suffer 51% attacks."
    },
    {
     "y": "2022",
     "t": "Bridges account for a large share of a record year of thefts."
    },
    {
     "y": "2025",
     "t": "Attackers take about 1.5 billion dollars in ether from the exchange Bybit."
    }
   ],
   "terms": [
    {
     "t": "Bridge",
     "d": "A system that moves value between two blockchains, usually by locking and issuing tokens."
    },
    {
     "t": "Approval scam",
     "d": "Tricking someone into granting a contract permission to spend their tokens."
    },
    {
     "t": "Rug pull",
     "d": "A project whose creators take investors' money and disappear."
    },
    {
     "t": "Bug bounty",
     "d": "A reward paid for reporting a vulnerability responsibly."
    }
   ],
   "check": [
    {
     "q": "Why are bridges such attractive targets?",
     "a": "They hold large locked deposits, often protected by a small number of keys or one complex contract."
    },
    {
     "q": "Why does a public ledger both help and hurt thieves?",
     "a": "They can move funds in minutes, but every step stays visible to investigators for ever."
    }
   ],
   "quiz": [
    {
     "q": "Where do most large losses occur?",
     "a": "In services, contracts and people around the chain",
     "w": [
      "In mistakes inside the SHA-256 hash function itself",
      "In Bitcoin's signatures",
      "In the block timestamps"
     ],
     "why": "The core cryptography has held."
    },
    {
     "q": "What is address poisoning?",
     "a": "Placing a look-alike address in your history",
     "w": [
      "Sending malware to miners",
      "Changing the block hash",
      "Changing the address stored inside a block"
     ],
     "why": "It relies on people checking only the ends."
    },
    {
     "q": "Why are small proof-of-work coins easier to attack?",
     "a": "Enough mining power can be rented cheaply",
     "w": [
      "Their keys are shorter",
      "They use no hashing",
      "Their users choose weaker passwords"
     ],
     "why": "Security depends on total work."
    },
    {
     "q": "What should you check before signing an approval?",
     "a": "Who the spender is and the amount allowed",
     "w": [
      "The colour of the button",
      "Whether other people have signed it today",
      "The coin's logo"
     ],
     "why": "An unlimited approval can be used later."
    },
    {
     "q": "Someone offers to recover your stolen coins for an upfront fee. This is probably",
     "a": "a second scam",
     "w": [
      "a police service",
      "a miner",
      "a normal refund"
     ],
     "why": "Real investigators do not ask victims for fees by chat."
    }
   ],
   "practice": [
    {
     "q": "A bridge is guarded by 9 keys and needs 5 signatures. Attackers phish one company that holds 4 of them and obtain a fifth. What rule was broken?",
     "a": "Keys must be held by truly independent parties. Holding four together reduced five separate failures to two."
    },
    {
     "q": "Write a two-line warning for a relative who has met an online friend with investment tips.",
     "a": "A stranger who turns a chat towards investments is following a known script. Send no money, and talk to us first."
    }
   ],
   "scene": {
    "n": [
     [
      "c",
      "block",
      5,
      1.6,
      "The chain",
      "Signatures and hashes. Not broken so far."
     ],
     [
      "b",
      "wall",
      0.6,
      0,
      "Bridge",
      "Large deposits behind few keys."
     ],
     [
      "e",
      "data",
      9.4,
      0,
      "Exchange",
      "Holds keys for millions of people."
     ],
     [
      "s",
      "gear",
      0.6,
      3.4,
      "Contracts",
      "Bugs are public and permanent."
     ],
     [
      "u",
      "person",
      9.4,
      3.4,
      "User",
      "Can be asked to sign anything."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c"
       }
      ],
      "The strong core",
      "Attackers rarely bother with it."
     ],
     [
      [
       {
        "f": "b",
        "t": "c",
        "k": "bad",
        "l": "5 of 9 keys"
       }
      ],
      "Through the bridge",
      "A few stolen keys release everything that was locked."
     ],
     [
      [
       {
        "f": "e",
        "t": "c",
        "k": "bad",
        "l": "withdraw all"
       }
      ],
      "Through the exchange",
      "One compromised office empties many customers' accounts."
     ],
     [
      [
       {
        "f": "u",
        "t": "s",
        "k": "bad",
        "l": "approve unlimited"
       },
       {
        "f": "s",
        "t": "c",
        "k": "bad",
        "l": "drain"
       }
      ],
      "Through a signature",
      "The user signed the permission. The contract used it later."
     ]
    ]
   },
   "intro": "Nobody has broken Bitcoin's signatures. Yet people have lost many billions of dollars in digital assets. The money went out through the buildings around the chain: exchanges, bridges, wallets, contracts and trusting people. // Studying those losses is a useful lesson for all of security. Attackers choose the weakest door.",
   "obj": [
    "Classify blockchain losses by layer",
    "Recognise common scams",
    "List sensible protections"
   ],
   "code": {
    "h": "Read before you sign",
    "t": "request:   approve(spender, amount)\nspender:   0x91c4...e07b      is it the site's published contract?\namount:    unlimited          why does it need more than this purchase?\nnetwork:   the one I expected?\ngain:      free tokens?       a free gift is the usual bait"
   },
   "demo": {
    "h": "Spot the poisoned address",
    "s": [
     "Write two long made-up addresses that share the first four and last four characters",
     "Mix them into a list of ten",
     "Ask a friend to find the one you *used last week* while showing only the ends",
     "Then show them in full",
     "Agree on a rule for how many characters to check"
    ]
   },
   "apps": [
    "Exchanges publish proof-of-reserve reports",
    "Tracing firms follow stolen coins across the public ledger",
    "Police forces freeze funds when thieves reach a regulated exchange"
   ],
   "summary": "The core of large blockchains has held, while the systems and people around it have not. Clear thinking about layers, careful signing and shared key control prevent most losses.",
   "take": [
    "The weakest door is rarely the mathematics",
    "Read what you sign",
    "Offers of free money or recovery are warnings"
   ],
   "reading": [
    "Chainalysis, Crypto Crime Report (annual)",
    "Reserve Bank of India and CERT-In public advisories on fraud",
    "Trail of Bits, Building Secure Contracts"
   ],
   "words": 846,
   "mins": 11
  },
  {
   "n": 60,
   "title": "Future of Blockchain",
   "desc": "Scaling, privacy, digital currencies and an honest look at the open questions.",
   "keys": "layer 2, rollup, CBDC, zero-knowledge, digital rupee, scalability",
   "lab": null,
   "related": [
    57,
    58,
    78
   ],
   "sections": [
    {
     "h": "The trilemma",
     "t": "Designers want a chain that is *decentralised*, *secure* and *fast*. It is easy to get two. If every node checks every payment, speed is limited by an ordinary computer. If only big machines take part, fewer people can check. This tension is often called the **blockchain trilemma**. It is a rule of thumb, not a proven law."
    },
    {
     "h": "Layers on top",
     "t": "**Rollups** process thousands of transactions elsewhere and post a compressed summary to the main chain. *Optimistic* rollups assume the summary is right and allow a period for challenges. *Zero-knowledge* rollups attach a short mathematical proof that it is right. Payment channels such as Lightning let two people update a balance privately and settle only at the end."
    },
    {
     "h": "Governments and doubts",
     "t": "A **central bank digital currency** is official money in digital form. India began testing the digital rupee in 2022. It need not use a blockchain, and it raises its own questions about privacy. Wider uses such as land records and supply chains have a mixed history, since a ledger cannot tell whether the first entry was honest. Quantum computers are a further challenge, because today's signatures would have to be replaced."
    }
   ],
   "history": [
    {
     "y": "2016",
     "t": "The Lightning Network paper describes off-chain payment channels."
    },
    {
     "y": "2020",
     "t": "The Bahamas launches the Sand Dollar, an early national digital currency."
    },
    {
     "y": "2022",
     "t": "The Reserve Bank of India begins digital rupee pilots."
    },
    {
     "y": "2024",
     "t": "Ethereum's Dencun upgrade cuts the cost of posting rollup data."
    }
   ],
   "terms": [
    {
     "t": "Trilemma",
     "d": "The difficulty of being decentralised, secure and fast at once."
    },
    {
     "t": "Rollup",
     "d": "A system that processes transactions off the main chain and posts a summary to it."
    },
    {
     "t": "Central bank digital currency",
     "d": "Digital money issued directly by a central bank."
    },
    {
     "t": "Stablecoin",
     "d": "A token designed to keep a steady value, usually against a national currency."
    }
   ],
   "check": [
    {
     "q": "What does a zero-knowledge rollup prove?",
     "a": "That the new state follows correctly from the old one and the batch of transactions."
    },
    {
     "q": "Why can a ledger not fix false input?",
     "a": "It records what it is told. Checking the real world needs inspectors, sensors or courts."
    }
   ],
   "quiz": [
    {
     "q": "Which three goals form the trilemma?",
     "a": "Decentralisation, security, speed",
     "w": [
      "Price, profit, volume",
      "Privacy, colour, size",
      "Privacy, price stability, low energy"
     ],
     "why": "Improving one tends to strain the others."
    },
    {
     "q": "How does an optimistic rollup catch errors?",
     "a": "A challenge period",
     "w": [
      "A government office",
      "A longer hash",
      "It cannot"
     ],
     "why": "Anyone may submit evidence that a summary is wrong."
    },
    {
     "q": "Who issues a central bank digital currency?",
     "a": "The central bank",
     "w": [
      "Miners",
      "An app store",
      "Its users"
     ],
     "why": "It is official money."
    },
    {
     "q": "A supply chain ledger says that mangoes are organic. What does the blockchain prove?",
     "a": "That the entry was not altered later",
     "w": [
      "That the mangoes are organic",
      "That an inspector has visited the farm",
      "That the price is fair"
     ],
     "why": "The claim is only as good as whoever entered it."
    },
    {
     "q": "Why do quantum computers matter here?",
     "a": "They could break current signature schemes",
     "w": [
      "They could mine every remaining coin at once",
      "They delete blocks",
      "They slow the network"
     ],
     "why": "Chains will need quantum-resistant signatures."
    }
   ],
   "practice": [
    {
     "q": "A chain handles 15 payments a second. How many can it do in a day?",
     "a": "15 × 86,400 = 1,296,000."
    },
    {
     "q": "Give one benefit and one privacy risk of a digital rupee.",
     "a": "Benefit: instant settlement in official money, even without a bank account. Risk: records of small purchases could be visible to authorities unless the design limits it."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "crowd",
      0.4,
      1.5,
      "Thousands of users",
      "Each makes small payments."
     ],
     [
      "r",
      "funnel",
      4.4,
      1.5,
      "Rollup",
      "Gathers and compresses them."
     ],
     [
      "p",
      "signed",
      7,
      3.6,
      "Proof",
      "Shows that the sums were done correctly."
     ],
     [
      "c",
      "block",
      9.8,
      1.5,
      "Main chain",
      "Slow, checked by many."
     ],
     [
      "d",
      "chart",
      4.4,
      3.9,
      "Direct route",
      "About 7 to 15 a second."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "u",
        "t": "d",
        "k": "open",
        "l": "one by one"
       },
       {
        "f": "d",
        "t": "c",
        "k": "open",
        "l": "slow"
       }
      ],
      "The bottleneck",
      "If everyone writes to the main chain, it fills up and fees rise."
     ],
     [
      [
       {
        "f": "u",
        "t": "r",
        "k": "open",
        "l": "payment"
       },
       {
        "f": "u",
        "t": "r",
        "k": "open",
        "l": "payment"
       },
       {
        "f": "u",
        "t": "r",
        "k": "open",
        "l": "payment"
       }
      ],
      "Gather",
      "A rollup processes payments away from the chain."
     ],
     [
      [
       {
        "f": "r",
        "t": "p",
        "k": "open",
        "l": "prove"
       }
      ],
      "Prove",
      "It produces a short proof that every balance was updated correctly."
     ],
     [
      [
       {
        "f": "r",
        "t": "c",
        "k": "open",
        "l": "summary"
       },
       {
        "f": "p",
        "t": "c",
        "k": "open",
        "l": "proof"
       },
       {
        "f": "c"
       }
      ],
      "Settle",
      "The main chain checks one proof in place of a thousand payments."
     ]
    ]
   },
   "intro": "Bitcoin's main chain handles about seven payments a second. India's UPI handles thousands. If shared ledgers are to matter in daily life, something has to change. // This chapter looks at the main directions of work, and at the reasons to be both curious and cautious.",
   "obj": [
    "Explain the scaling trade-off",
    "Describe rollups and zero-knowledge proofs simply",
    "Compare public chains with digital currencies issued by central banks"
   ],
   "code": {
    "h": "Why batching helps",
    "t": "1 payment posted alone            say 100 units of space\nrollup of 1,000 payments\n  compressed data   1,000 x 12  = 12,000\n  proof or overhead              = 500\n  per payment                    = 12.5 units, eight times less\n(round numbers, for illustration)"
   },
   "demo": {
    "h": "Judge a proposal",
    "s": [
     "Find a news story about a blockchain project",
     "Ask who writes to the ledger and whether they distrust each other",
     "Ask who would fix a wrong entry",
     "Ask what happens if the company behind it closes",
     "Write a verdict: blockchain, database or paper"
    ]
   },
   "apps": [
    "Stablecoins are used for some cross-border payments",
    "Zero-knowledge proofs are being tried for age checks and identity",
    "Several central banks test links between national payment systems"
   ],
   "summary": "Work on scaling, proofs and official digital money continues, and some of it is promising. The lasting questions are who must be trusted, who corrects mistakes and whether a simpler tool would do.",
   "take": [
    "Speed, openness and safety pull against each other",
    "Rollups move work off the chain",
    "Ask what problem is being solved before choosing the tool"
   ],
   "reading": [
    "Vitalik Buterin, An Incomplete Guide to Rollups",
    "Reserve Bank of India, Concept Note on Central Bank Digital Currency, 2022",
    "Bank for International Settlements, CBDC survey papers"
   ],
   "words": 808,
   "mins": 10
  }
 ],
 "title": "Bitcoin & Blockchain Security",
 "level": "Intermediate",
 "desc": "How a public ledger works without a bank, what secures it, and where it fails. This course explains technology and is not investment advice.",
 "objectives": [
  "Explain blocks, keys, transactions and mining",
  "Compare proof of work with proof of stake",
  "Judge claims about blockchains critically"
 ],
 "prereq": [
  "Hash functions and signatures, from chapters 28 and 29"
 ],
 "outcomes": [
  "Follow a payment from wallet to block",
  "Say why old blocks are hard to change",
  "Recognise common losses and scams"
 ]
});
