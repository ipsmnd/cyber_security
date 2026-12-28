K.courses.push({
 "id": 3,
 "chapters": [
  {
   "n": 21,
   "title": "Introduction to Modern Cryptography",
   "desc": "The security goals, definitions and habits that separate modern design from clever puzzles.",
   "keys": "primitives, security level, provable security, threat model, AEAD",
   "lab": null,
   "related": [
    2,
    10,
    22
   ],
   "sections": [
    {
     "h": "The toolbox",
     "t": "A **primitive** is a basic building block. *Symmetric ciphers* keep data secret with one shared key. *Hash functions* make fingerprints. *Message authentication codes* prove that data was not altered by anyone without the key. *Public-key encryption* and *key exchange* serve people who share nothing yet. *Digital signatures* prove origin to everyone. A **protocol** such as TLS combines them."
    },
    {
     "h": "Security levels",
     "t": "A scheme has **128-bit security** if the best known attack needs about 2¹²⁸ steps. The number is about effort, not key length. AES-128 gives 128 bits from a 128-bit key. RSA needs about 3,072 bits for the same level, because factoring methods are much better than guessing. Elliptic curves need about 256."
    },
    {
     "h": "Rules learned the hard way",
     "t": "Encrypting without checking integrity invites tampering, so the modern default is **authenticated encryption**, such as AES-GCM or ChaCha20-Poly1305. Use tested libraries, because a small mistake can undo a perfect algorithm. Plan to replace algorithms later, an ability called **crypto-agility**. And state your **threat model** first: who is the attacker, and what can they reach?"
    }
   ],
   "history": [
    {
     "y": "1982",
     "t": "Goldwasser and Micali define semantic security, putting secrecy on a formal footing."
    },
    {
     "y": "2000",
     "t": "Bellare and Namprempre show why encrypting first and then authenticating is the safe order."
    },
    {
     "y": "2018",
     "t": "TLS 1.3 allows only authenticated encryption."
    }
   ],
   "terms": [
    {
     "t": "Primitive",
     "d": "A basic cryptographic building block, such as a cipher or hash."
    },
    {
     "t": "Security level",
     "d": "The work, in bits, needed by the best known attack."
    },
    {
     "t": "Authenticated encryption",
     "d": "Encryption that also detects any alteration of the data."
    },
    {
     "t": "Threat model",
     "d": "A statement of what is protected, from whom, and with what abilities."
    }
   ],
   "check": [
    {
     "q": "Why does RSA need longer keys than AES for equal security?",
     "a": "Factoring algorithms are far faster than trying every key, so the numbers must grow to compensate."
    },
    {
     "q": "Why is a home-made cipher risky even if you cannot break it?",
     "a": "It shows only that you cannot break it. Published ciphers have survived many experts."
    }
   ],
   "quiz": [
    {
     "q": "What does 128-bit security mean?",
     "a": "The best known attack takes about 2¹²⁸ steps",
     "w": [
      "The key is 128 letters long",
      "It lasts 128 years",
      "The message is padded until it is 2¹²⁸ bits long"
     ],
     "why": "It measures the attacker's work."
    },
    {
     "q": "Which gives secrecy and tamper detection together?",
     "a": "AES-GCM",
     "w": [
      "SHA-256",
      "Plain AES-CTR",
      "Base64"
     ],
     "why": "GCM adds an authentication tag to the encrypted data."
    },
    {
     "q": "Which tool proves authorship to anyone, without a shared key?",
     "a": "A digital signature",
     "w": [
      "An HMAC",
      "A stream cipher",
      "A checksum"
     ],
     "why": "An HMAC can be checked only by someone holding the same key."
    },
    {
     "q": "What should come first in a design?",
     "a": "A threat model",
     "w": [
      "A choice of key length",
      "A logo",
      "The fastest algorithm"
     ],
     "why": "You need to know what you are defending against."
    },
    {
     "q": "Crypto-agility is the ability to",
     "a": "replace algorithms without rebuilding the system",
     "w": [
      "encrypt faster",
      "run the same algorithm on many devices",
      "run on phones"
     ],
     "why": "Algorithms age, and systems must be able to move on."
    }
   ],
   "practice": [
    {
     "q": "Which primitive would you use to check a downloaded file against a value on a trusted page?",
     "a": "A hash such as SHA-256. The trusted page supplies the authenticity."
    },
    {
     "q": "A system encrypts messages but an attacker can flip bits without being noticed. What is missing?",
     "a": "Integrity protection. Switch to authenticated encryption."
    }
   ],
   "scene": {
    "n": [
     [
      "m",
      "letter",
      0.4,
      1.6,
      "Your data",
      "Needs secrecy, integrity and proof of origin."
     ],
     [
      "c",
      "lock",
      4,
      0,
      "Cipher",
      "Secrecy with a shared key."
     ],
     [
      "h",
      "finger",
      4,
      3.3,
      "Hash and MAC",
      "Detects change."
     ],
     [
      "s",
      "signed",
      7.2,
      1.6,
      "Signature",
      "Proves who wrote it."
     ],
     [
      "p",
      "shield",
      10,
      0,
      "Protocol",
      "Joins the tools in a safe order."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "m",
        "t": "c",
        "k": "lock",
        "l": "secret"
       }
      ],
      "Goal one: secrecy",
      "A symmetric cipher hides the content from anyone without the key."
     ],
     [
      [
       {
        "f": "m",
        "t": "h",
        "k": "open",
        "l": "tag"
       }
      ],
      "Goal two: integrity",
      "A hash or authentication code reveals any alteration."
     ],
     [
      [
       {
        "f": "h",
        "t": "s",
        "k": "open",
        "l": "sign"
       }
      ],
      "Goal three: identity",
      "A signature ties the fingerprint to one person's private key."
     ],
     [
      [
       {
        "f": "c",
        "t": "p",
        "k": "lock",
        "l": "data"
       },
       {
        "f": "s",
        "t": "p",
        "k": "lock",
        "l": "proof"
       }
      ],
      "Combine with care",
      "A protocol such as TLS fixes the order and the checks. Most failures happen in this joining step."
     ]
    ]
   },
   "intro": "A classical designer asked, *can I break this?* and if the answer was no, called it safe. A modern designer writes down exactly what an attacker may do, exactly what counts as winning, and then gives evidence that winning is too expensive. // That change of attitude matters more than any single algorithm. This chapter gives you the map for the rest of the course.",
   "obj": [
    "List the main primitives and what each promises",
    "Read a security level in bits",
    "Explain why you should not invent your own cipher"
   ],
   "code": {
    "h": "Which tool for which job?",
    "t": "need                                  tool\nkeep a file secret                    AES-GCM, ChaCha20-Poly1305\ndetect accidental change              SHA-256\ndetect deliberate change, shared key  HMAC-SHA-256\nprove authorship to anyone            Ed25519, ECDSA, RSA-PSS\nagree a key with a stranger           X25519, ML-KEM\nstore passwords                       Argon2id, scrypt, bcrypt"
   },
   "demo": {
    "h": "Write a threat model",
    "s": [
     "Choose something real, such as a diary app",
     "List what you want to protect",
     "List three attackers: a sibling with your phone, a thief, the app company",
     "For each, note what they can reach",
     "Pick one primitive from the table for each and note who it does not stop"
    ]
   },
   "apps": [
    "Phone storage encryption uses AES with keys held in a secure chip",
    "Software updates are checked with digital signatures",
    "Payment cards use authentication codes for every tap"
   ],
   "summary": "Modern cryptography defines its goals and attackers precisely, builds from tested primitives, and joins them in protocols. Authenticated encryption and honest threat models are its everyday habits.",
   "take": [
    "Define the attacker before choosing tools",
    "Bits measure work and not key length",
    "Use reviewed libraries, never home-made ciphers"
   ],
   "reading": [
    "Introduction to Modern Cryptography by Katz and Lindell",
    "Serious Cryptography by Jean-Philippe Aumasson",
    "NIST SP 800-57 on key management"
   ],
   "words": 800,
   "mins": 10
  },
  {
   "n": 22,
   "title": "Symmetric Encryption",
   "desc": "One shared key for both ends: block ciphers, modes and the nonce that must not repeat.",
   "keys": "block cipher, stream cipher, ECB, CBC, CTR, GCM, nonce, IV",
   "lab": "aes",
   "related": [
    15,
    23,
    30
   ],
   "sections": [
    {
     "h": "Blocks and streams",
     "t": "A **block cipher** such as AES transforms a fixed chunk, 16 bytes at a time. A **stream cipher** such as ChaCha20 produces a keystream and XORs it with data of any length. A block cipher can behave like a stream cipher by encrypting a counter, which is called CTR mode."
    },
    {
     "h": "Modes of operation",
     "t": "The simplest way to handle many blocks is to encrypt each on its own. This is **ECB**, and it is unsafe, since equal blocks give equal ciphertext. Encrypt a picture with ECB and you can still see its outline. **CBC** mixes each block with the previous one. **CTR** encrypts a counter. **GCM** adds an authentication tag to CTR, and it is the common choice today."
    },
    {
     "h": "Nonces",
     "t": "A **nonce** is a number used once. It makes two encryptions of the same message look different. It need not be secret, but in CTR and GCM it must never repeat with the same key. A repeat produces the same keystream twice, which is the reused one-time pad again. In GCM it also lets an attacker forge messages."
    }
   ],
   "history": [
    {
     "y": "1980",
     "t": "FIPS 81 standardises four modes of operation for DES, including ECB and CBC."
    },
    {
     "y": "2004",
     "t": "McGrew and Viega propose Galois/Counter Mode, GCM."
    },
    {
     "y": "2013",
     "t": "Adobe loses about 150 million password records encrypted with 3DES in ECB mode, and equal passwords show as equal."
    },
    {
     "y": "2020",
     "t": "The Zerologon flaw shows what an all-zero initial value can do."
    }
   ],
   "terms": [
    {
     "t": "Symmetric encryption",
     "d": "Encryption in which the same key locks and unlocks."
    },
    {
     "t": "Mode of operation",
     "d": "A method for applying a block cipher to data longer than one block."
    },
    {
     "t": "Nonce",
     "d": "A number used only once with a given key."
    },
    {
     "t": "Authentication tag",
     "d": "A short code that reveals any change to encrypted data."
    }
   ],
   "check": [
    {
     "q": "Is the nonce a secret?",
     "a": "No. It travels beside the ciphertext. What matters is that it never repeats under the same key."
    },
    {
     "q": "Why does ECB reveal pictures?",
     "a": "Large areas of one colour contain identical blocks, which all encrypt to the same value."
    }
   ],
   "quiz": [
    {
     "q": "How many keys does symmetric encryption use between two people?",
     "a": "One shared key",
     "w": [
      "Two public keys",
      "One each, kept different",
      "None"
     ],
     "why": "The same key encrypts and decrypts."
    },
    {
     "q": "Which mode should you avoid for ordinary data?",
     "a": "ECB",
     "w": [
      "GCM",
      "CTR with a tag",
      "XTS on disks"
     ],
     "why": "Identical blocks stay identical."
    },
    {
     "q": "Repeating a nonce in GCM",
     "a": "leaks message relations and allows forgery",
     "w": [
      "makes the message longer but does no other harm",
      "only wastes space",
      "makes the key public"
     ],
     "why": "The keystream repeats and the authentication key is exposed."
    },
    {
     "q": "AES encrypts data in blocks of",
     "a": "16 bytes",
     "w": [
      "8 bytes",
      "32 bytes",
      "256 bytes"
     ],
     "why": "The block is 128 bits whatever the key length."
    },
    {
     "q": "What does the GCM tag provide?",
     "a": "Proof the data was not altered",
     "w": [
      "A longer key",
      "A faster way to find the right key",
      "A new nonce"
     ],
     "why": "Decryption is refused if the tag does not match."
    }
   ],
   "practice": [
    {
     "q": "Ten people each want a private symmetric key with every other. How many keys are needed?",
     "a": "10 × 9 ÷ 2 = 45. This is why public-key methods are useful."
    },
    {
     "q": "A program uses a counter as the nonce but resets it to zero on every restart with the same key. What happens?",
     "a": "Nonces repeat after each restart, so keystreams repeat. Store the counter or make a new key at start-up."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "person",
      0.4,
      0,
      "Asha",
      "Holds the shared key."
     ],
     [
      "k",
      "key",
      5,
      0,
      "Shared key",
      "The same for both people."
     ],
     [
      "b",
      "person",
      9.6,
      0,
      "Ravi",
      "Holds the same key."
     ],
     [
      "n",
      "dice",
      2.4,
      3.2,
      "Nonce",
      "New for every message, not secret."
     ],
     [
      "e",
      "spy",
      7.4,
      3.2,
      "Eavesdropper",
      "Sees the nonce and ciphertext."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "k",
        "t": "a",
        "k": "key",
        "l": "key"
       },
       {
        "f": "k",
        "t": "b",
        "k": "key",
        "l": "key"
       }
      ],
      "One key, two copies",
      "Both must have it already. How they got it is another chapter."
     ],
     [
      [
       {
        "f": "n",
        "t": "a",
        "k": "open",
        "l": "nonce 41"
       }
      ],
      "A fresh number",
      "Asha picks a nonce she has never used with this key."
     ],
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "lock",
        "l": "x9Qf + 41"
       }
      ],
      "Lock and send",
      "The nonce travels in the open beside the sealed message and its tag."
     ],
     [
      [
       {
        "f": "b"
       },
       {
        "f": "a",
        "t": "e",
        "k": "lock",
        "l": "x9Qf"
       },
       {
        "f": "e"
       }
      ],
      "Unlock or refuse",
      "Ravi checks the tag, then decrypts. The eavesdropper cannot read it, and any change makes the tag fail."
     ]
    ]
   },
   "intro": "A house key that locks the door also opens it. Symmetric encryption works the same way: one key, held by both people, does both jobs. It is fast enough to encrypt video as you watch it. // Two questions follow. How do you encrypt more than one block safely? And how do both people get the same key? This chapter answers the first. Chapter 30 answers the second.",
   "obj": [
    "Compare block and stream ciphers",
    "Explain why ECB mode leaks",
    "State the rules for nonces"
   ],
   "code": {
    "h": "AES-GCM with the browser's own library",
    "t": "const key = await crypto.subtle.generateKey(\n  { name: \"AES-GCM\", length: 256 }, false, [\"encrypt\", \"decrypt\"]);\nconst iv = crypto.getRandomValues(new Uint8Array(12));   // fresh each time\nconst sealed = await crypto.subtle.encrypt(\n  { name: \"AES-GCM\", iv }, key, new TextEncoder().encode(\"Meet at nine\"));\n// store or send iv + sealed; the iv is not secret"
   },
   "demo": {
    "h": "See equal blocks",
    "s": [
     "Open the AES lab with any key and note the final ciphertext",
     "Reload the lab and enter the same message and key",
     "The ciphertext is identical, which is exactly the ECB problem",
     "Now change one letter of the message",
     "Compare: the whole block is different"
    ]
   },
   "apps": [
    "Full-disk encryption uses a special mode, XTS, made for storage",
    "Wi-Fi with WPA2 and WPA3 uses AES with counters",
    "Video calls encrypt each packet with a new nonce"
   ],
   "summary": "Symmetric ciphers are fast and strong when used in a sound mode. Authenticated modes with a fresh nonce for each message are the safe default.",
   "take": [
    "ECB leaks patterns",
    "Never repeat a nonce with one key",
    "Prefer AES-GCM or ChaCha20-Poly1305"
   ],
   "reading": [
    "NIST SP 800-38D, on GCM",
    "Serious Cryptography by Jean-Philippe Aumasson, chapters 4 and 8",
    "RFC 8439, ChaCha20-Poly1305"
   ],
   "words": 831,
   "mins": 10
  },
  {
   "n": 23,
   "title": "AES Encryption",
   "desc": "Inside the Advanced Encryption Standard: ten rounds of four simple steps.",
   "keys": "AES, Rijndael, S-box, SubBytes, ShiftRows, MixColumns, key schedule",
   "lab": "aes",
   "related": [
    22,
    24,
    14
   ],
   "sections": [
    {
     "h": "The state and the steps",
     "t": "Sixteen bytes fill a 4 × 4 grid. **SubBytes** replaces each byte using a fixed table. **ShiftRows** slides row 1 by one place, row 2 by two and row 3 by three. **MixColumns** blends the four bytes of each column. **AddRoundKey** XORs the grid with a round key. The last round leaves out MixColumns."
    },
    {
     "h": "Why these four?",
     "t": "SubBytes is the only non-linear step. Without it, the whole cipher could be solved as a set of simple equations. ShiftRows and MixColumns supply diffusion: after two rounds every output byte depends on every input byte. AddRoundKey brings in the secret. Change one input bit and about half of the 128 output bits change."
    },
    {
     "h": "Keys and rounds",
     "t": "A 128-bit key uses 10 rounds, 192 bits uses 12 and 256 bits uses 14. A **key schedule** stretches the main key into one round key more than the number of rounds. After more than twenty years of study, the best attack on full AES-128 saves only a factor of about four over trying every key. Real failures come from poor modes, leaked keys and side channels."
    }
   ],
   "history": [
    {
     "y": "1997",
     "t": "NIST invites designs to replace DES."
    },
    {
     "y": "1998",
     "t": "Rijndael enters the contest with fourteen other candidates."
    },
    {
     "y": "2001",
     "t": "AES is published as FIPS 197."
    },
    {
     "y": "2010",
     "t": "Intel processors gain AES instructions, making it faster and safer against timing attacks."
    }
   ],
   "terms": [
    {
     "t": "S-box",
     "d": "A fixed table that replaces one byte with another in a non-linear way."
    },
    {
     "t": "State",
     "d": "The 4 by 4 grid of bytes that AES works on."
    },
    {
     "t": "Key schedule",
     "d": "The routine that derives one round key for each round from the main key."
    },
    {
     "t": "Round",
     "d": "One pass through the steps of a block cipher."
    }
   ],
   "check": [
    {
     "q": "What would happen without SubBytes?",
     "a": "Every remaining step is linear, so an attacker could solve for the key with ordinary algebra."
    },
    {
     "q": "Why does the last round skip MixColumns?",
     "a": "It would add no security there, and leaving it out keeps encryption and decryption similar in structure."
    }
   ],
   "quiz": [
    {
     "q": "How many rounds does AES-256 use?",
     "a": "14",
     "w": [
      "10",
      "12",
      "16"
     ],
     "why": "The counts are 10, 12 and 14 for the three key sizes."
    },
    {
     "q": "Which step is non-linear?",
     "a": "SubBytes",
     "w": [
      "ShiftRows",
      "MixColumns",
      "AddRoundKey"
     ],
     "why": "The S-box is the source of confusion."
    },
    {
     "q": "What does ShiftRows do to row 2?",
     "a": "Moves it left by two places",
     "w": [
      "Reverses it",
      "Doubles its values",
      "Swaps it with the row directly below"
     ],
     "why": "Row number equals the size of the shift, starting from row 0."
    },
    {
     "q": "AES was chosen by",
     "a": "a public competition run by NIST",
     "w": [
      "a private vote among Belgian universities",
      "the inventor of DES",
      "internet companies"
     ],
     "why": "Fifteen candidates were examined in the open."
    },
    {
     "q": "What is the block size of AES-192?",
     "a": "128 bits",
     "w": [
      "192 bits",
      "256 bits",
      "64 bits"
     ],
     "why": "Only the key length changes."
    }
   ],
   "practice": [
    {
     "q": "How many round keys does AES-128 need?",
     "a": "Eleven: one before round 1 and one for each of ten rounds."
    },
    {
     "q": "After ShiftRows, where does the byte in row 3, column 0 go?",
     "a": "It moves left three places and wraps round to column 1."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "grid",
      0.4,
      0,
      "16 bytes",
      "The message block in a square."
     ],
     [
      "b",
      "list",
      3.4,
      1.7,
      "SubBytes",
      "Swaps each byte using a table."
     ],
     [
      "r",
      "gear",
      6.8,
      0,
      "Shift and mix",
      "Rows slide, columns blend."
     ],
     [
      "k",
      "key",
      6.8,
      3.3,
      "Round key",
      "A new one every round."
     ],
     [
      "c",
      "lock",
      10,
      1.7,
      "Ciphertext",
      "After ten rounds."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "b",
        "k": "open",
        "l": "53"
       }
      ],
      "Substitute",
      "The byte 53 becomes ED. The table is public, and its shape resists algebra."
     ],
     [
      [
       {
        "f": "b",
        "t": "r",
        "k": "open",
        "l": "ED"
       }
      ],
      "Shift and mix",
      "Rows slide sideways and columns blend, so each byte influences its neighbours."
     ],
     [
      [
       {
        "f": "k",
        "t": "r",
        "k": "key",
        "l": "round 1"
       }
      ],
      "Add the key",
      "XOR with the round key ties the grid to your secret."
     ],
     [
      [
       {
        "f": "r",
        "t": "c",
        "k": "lock",
        "l": "x 10"
       }
      ],
      "Repeat",
      "After two rounds every byte depends on all sixteen. After ten, no pattern is left."
     ]
    ]
   },
   "intro": "Your phone's storage, your Wi-Fi and almost every secure website depend on one algorithm. It was designed by two Belgians, Joan Daemen and Vincent Rijmen, tested in public for years, and chosen as a standard in 2001. // Nothing in it is mysterious. It arranges 16 bytes in a square, then repeats four small steps until nothing of the original can be recognised.",
   "obj": [
    "Describe the four steps of a round",
    "Say what each contributes",
    "Compare the three key sizes"
   ],
   "code": {
    "h": "One round, in outline",
    "t": "state = 16 bytes in a 4 x 4 grid\nfor round = 1 to 10:\n    state = SubBytes(state)          each byte -> S-box[byte]\n    state = ShiftRows(state)         row r moves left by r\n    if round < 10:\n        state = MixColumns(state)    each column -> blended column\n    state = state XOR roundKey[round]"
   },
   "demo": {
    "h": "Watch one bit spread",
    "s": [
     "Open the lab and step to round 1, SubBytes",
     "Note how many cells are highlighted after each step",
     "Go to the last step and copy the ciphertext",
     "Change one letter of the message by one, such as A to B",
     "Compare the two outputs and count the hex digits that stayed the same"
    ]
   },
   "apps": [
    "BitLocker and FileVault encrypt disks with AES",
    "WPA2 and WPA3 protect Wi-Fi with it",
    "Contactless cards and transport passes use small AES chips"
   ],
   "summary": "AES repeats substitution, shifting, mixing and key addition over a 16-byte grid. Each step is simple, and together they give a cipher with no practical break when used properly.",
   "take": [
    "SubBytes confuses, and ShiftRows with MixColumns diffuse",
    "Longer keys mean more rounds",
    "Trust the cipher and check the way it is used"
   ],
   "reading": [
    "FIPS 197, Advanced Encryption Standard",
    "The Design of Rijndael by Daemen and Rijmen",
    "A Stick Figure Guide to AES by Jeff Moser"
   ],
   "words": 783,
   "mins": 10
  },
  {
   "n": 24,
   "title": "DES and 3DES",
   "desc": "The first public cipher standard, how it aged, and how it was retired.",
   "keys": "DES, Feistel, Lucifer, triple DES, Deep Crack, Sweet32",
   "lab": null,
   "related": [
    23,
    20,
    10
   ],
   "sections": [
    {
     "h": "The Feistel idea",
     "t": "DES splits a 64-bit block into halves, L and R. In each round it scrambles R with a round key and XORs the result into L, then swaps the halves. Sixteen rounds do the job. The neat part is that the scrambling function need not be reversible. Running the same rounds with keys in the opposite order decrypts."
    },
    {
     "h": "The argument about the key",
     "t": "IBM's earlier design, Lucifer, used longer keys. The final standard had 56 bits, and critics including Diffie and Hellman said a rich agency could search them all. The NSA had also asked for changes to the S-boxes without explaining. Years later it emerged that those changes *strengthened* DES against **differential cryptanalysis**, which was then unknown to the public. The short key was the true weakness."
    },
    {
     "h": "Triple DES",
     "t": "3DES runs DES three times, encrypt, decrypt, encrypt, with two or three keys. Setting all the keys equal gives plain DES, which made upgrades easy. It is slow, and a **meet-in-the-middle** attack cuts three-key strength to about 112 bits. Its 64-bit block is the lasting problem. After about 2³² blocks, or 32 GB, repeated blocks begin to leak information, as the Sweet32 attack showed."
    }
   ],
   "history": [
    {
     "y": "1977",
     "t": "DES is published as FIPS 46."
    },
    {
     "y": "1990",
     "t": "Biham and Shamir publish differential cryptanalysis."
    },
    {
     "y": "1998",
     "t": "Deep Crack, built for under 250,000 dollars, finds a DES key in 56 hours."
    },
    {
     "y": "2016",
     "t": "The Sweet32 attack exploits the 64-bit block of 3DES."
    },
    {
     "y": "2023",
     "t": "NIST ends approval of 3DES for new encryption after 31 December."
    }
   ],
   "terms": [
    {
     "t": "Feistel network",
     "d": "A cipher structure that processes one half of a block and XORs it into the other."
    },
    {
     "t": "Differential cryptanalysis",
     "d": "Studying how changes in input pairs affect output pairs to find the key."
    },
    {
     "t": "Meet-in-the-middle",
     "d": "An attack that works from both ends of a repeated encryption and matches in between."
    },
    {
     "t": "Block collision",
     "d": "Two equal ciphertext blocks, which can leak a relation between plaintexts."
    }
   ],
   "check": [
    {
     "q": "Why not use double DES?",
     "a": "A meet-in-the-middle attack breaks it with about 2⁵⁷ work, barely more than DES."
    },
    {
     "q": "Why does a small block size matter if the key is long?",
     "a": "After enough data, blocks repeat by the birthday effect, whatever the key length."
    }
   ],
   "quiz": [
    {
     "q": "What is the effective key length of DES?",
     "a": "56 bits",
     "w": [
      "64 bits",
      "112 bits",
      "128 bits"
     ],
     "why": "The key is stored in 64 bits, but 8 of them are parity checks."
    },
    {
     "q": "In a Feistel cipher, the function F",
     "a": "need not be reversible",
     "w": [
      "must be reversible",
      "must be secret",
      "must be linear"
     ],
     "why": "Decryption recomputes F and never inverts it."
    },
    {
     "q": "What did the unexplained S-box changes turn out to do?",
     "a": "Resist differential cryptanalysis",
     "w": [
      "Give the government a hidden master key",
      "Speed up hardware",
      "Shorten the key"
     ],
     "why": "IBM and the NSA already knew of the attack."
    },
    {
     "q": "What does Sweet32 exploit?",
     "a": "The 64-bit block size",
     "w": [
      "The 56-bit key",
      "A weak random generator",
      "A timing leak"
     ],
     "why": "Long connections produce repeated blocks."
    },
    {
     "q": "Three-key 3DES gives about how much security?",
     "a": "112 bits",
     "w": [
      "168 bits",
      "56 bits",
      "256 bits"
     ],
     "why": "Meet-in-the-middle removes the strength of one of the keys."
    }
   ],
   "practice": [
    {
     "q": "How many times larger is the AES-128 key space than that of DES?",
     "a": "2¹²⁸ ÷ 2⁵⁶ = 2⁷², about 4.7 × 10²¹."
    },
    {
     "q": "How much data can pass before 2³² blocks of 8 bytes are used?",
     "a": "2³² × 8 bytes = 32 GiB, about 34 billion bytes."
    }
   ],
   "scene": {
    "n": [
     [
      "l",
      "doc",
      0.4,
      0,
      "Left half",
      "32 bits."
     ],
     [
      "r",
      "doc",
      0.4,
      3.2,
      "Right half",
      "32 bits."
     ],
     [
      "f",
      "gear",
      4.4,
      3.2,
      "F and key",
      "Scrambles the right half. Never run backwards."
     ],
     [
      "x",
      "net",
      4.4,
      0,
      "XOR",
      "Mixes the scramble into the left half."
     ],
     [
      "o",
      "grid",
      9.6,
      1.6,
      "Next round",
      "Halves swapped, ready to repeat."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "l"
       },
       {
        "f": "r"
       }
      ],
      "Split the block",
      "64 bits are cut into two halves."
     ],
     [
      [
       {
        "f": "r",
        "t": "f",
        "k": "open",
        "l": "R"
       }
      ],
      "Scramble one side",
      "Only the right half enters F, together with a round key."
     ],
     [
      [
       {
        "f": "f",
        "t": "x",
        "k": "open",
        "l": "F(R,k)"
       },
       {
        "f": "l",
        "t": "x",
        "k": "open",
        "l": "L"
       }
      ],
      "Mix it in",
      "The result is XORed into the left half. XOR can be undone, so F need not be."
     ],
     [
      [
       {
        "f": "x",
        "t": "o",
        "k": "open",
        "l": "new R"
       },
       {
        "f": "r",
        "t": "o",
        "k": "open",
        "l": "new L"
       }
      ],
      "Swap and repeat",
      "Sixteen rounds later the block is sealed. Use the keys in the opposite order to open it."
     ]
    ]
   },
   "intro": "In 1977 the United States did something new. It published an encryption algorithm for anyone to use. The Data Encryption Standard protected bank machines and phone lines for a quarter of a century. // It is retired now, but it is worth knowing. It taught the world how block ciphers work, and its story shows how a good design dies when its key is too short.",
   "obj": [
    "Explain the Feistel structure",
    "Say why 56 bits stopped being enough",
    "Describe why triple DES was a bridge and not a destination"
   ],
   "code": {
    "h": "One Feistel round and its reverse",
    "t": "encrypt:   L' = R\n           R' = L XOR F(R, k)\n\ndecrypt:   R  = L'\n           L  = R' XOR F(L', k)\n\nF is never run backwards. It only has to give the same output again."
   },
   "demo": {
    "h": "Run a paper Feistel",
    "s": [
     "Take L = 1010 and R = 0110 with the key k = 0011",
     "Let F(R, k) be R XOR k, which gives 0101",
     "Compute the new R as 1010 XOR 0101 = 1111 and the new L as 0110",
     "Reverse it using the second pair of formulas",
     "Try a stranger F, such as reversing the bits first, and check that it still decrypts"
    ]
   },
   "apps": [
    "Old bank terminals and smart cards ran on DES and 3DES for decades",
    "Other ciphers such as Blowfish and Camellia use the Feistel structure",
    "Its retirement is a model for today's move to quantum-safe algorithms"
   ],
   "summary": "DES brought open, tested encryption to the public and introduced the Feistel design widely. Its short key and small block aged it, and 3DES only extended its life until AES took over.",
   "take": [
    "Good design cannot rescue a short key",
    "Block size sets a limit on data as well",
    "Plan to retire algorithms before they fail"
   ],
   "reading": [
    "FIPS 46-3, Data Encryption Standard",
    "Cracking DES by the Electronic Frontier Foundation",
    "Bhargavan and Leurent, On the Practical (In-)Security of 64-bit Block Ciphers, 2016"
   ],
   "words": 865,
   "mins": 11
  },
  {
   "n": 25,
   "title": "Asymmetric Encryption",
   "desc": "A public key to lock, a private key to open: how strangers send secrets.",
   "keys": "public key, private key, key pair, hybrid encryption, trapdoor",
   "lab": "rsa",
   "related": [
    26,
    27,
    30
   ],
   "sections": [
    {
     "h": "Two keys, two jobs",
     "t": "To send you a secret, I use your **public key**. To open it, you use your **private key**. For signatures the roles reverse: you sign with the private key and anyone checks with the public one. Losing the private key means losing access. Leaking it means that others can read your mail or sign as you."
    },
    {
     "h": "Trapdoors",
     "t": "The pair is linked by a function that is easy one way and hard to reverse, unless you know a hidden fact. In RSA the hidden fact is the two primes. This is a **trapdoor one-way function**. The public key contains enough to lock. Working out the private key from it is possible in principle and out of reach in practice."
    },
    {
     "h": "Hybrid encryption",
     "t": "Public-key operations are thousands of times slower than AES and handle only short inputs. So software makes a random AES key, encrypts the file with it, and uses the public key only to wrap that small key. Email encryption and TLS both follow this pattern. One question remains: how do you know a public key really belongs to its owner? Chapter 36 is about that."
    }
   ],
   "history": [
    {
     "y": "1970",
     "t": "James Ellis at GCHQ describes non-secret encryption in a classified note."
    },
    {
     "y": "1976",
     "t": "Diffie and Hellman publish the idea of public-key cryptography."
    },
    {
     "y": "1977",
     "t": "Rivest, Shamir and Adleman create the first practical public system."
    },
    {
     "y": "1991",
     "t": "Phil Zimmermann releases PGP, bringing hybrid encryption to email."
    }
   ],
   "terms": [
    {
     "t": "Public key",
     "d": "The half of a key pair that is shared openly, used to encrypt or to check signatures."
    },
    {
     "t": "Private key",
     "d": "The half of a key pair that is kept secret, used to decrypt or to sign."
    },
    {
     "t": "Trapdoor function",
     "d": "A function easy to compute and hard to reverse without a secret fact."
    },
    {
     "t": "Hybrid encryption",
     "d": "Using a public key to protect a random symmetric key that encrypts the data."
    }
   ],
   "check": [
    {
     "q": "Why not encrypt the entire file with the public key?",
     "a": "It is slow and limited to small inputs. Wrapping a short symmetric key gives the same protection."
    },
    {
     "q": "Can you publish a public key on a billboard?",
     "a": "Yes, though readers must have some way to know that nobody replaced it."
    }
   ],
   "quiz": [
    {
     "q": "Which key do you use to encrypt a message to Meera?",
     "a": "Meera's public key",
     "w": [
      "Your private key",
      "Meera's private key",
      "Your public key"
     ],
     "why": "Only her private key can then open it."
    },
    {
     "q": "What does a signature need?",
     "a": "The signer's private key",
     "w": [
      "The reader's public key",
      "A shared password",
      "The reader's private key"
     ],
     "why": "Anyone can then verify it with the signer's public key."
    },
    {
     "q": "In hybrid encryption the large file is encrypted with",
     "a": "a random symmetric key",
     "w": [
      "the public key",
      "the private key",
      "the sender's own private key"
     ],
     "why": "The public key only wraps that symmetric key."
    },
    {
     "q": "Who described the idea in secret before 1976?",
     "a": "James Ellis at GCHQ",
     "w": [
      "Alan Turing",
      "Claude Shannon",
      "Horst Feistel"
     ],
     "why": "His work was declassified in 1997."
    },
    {
     "q": "What must a sender check about a public key?",
     "a": "That it belongs to the right person",
     "w": [
      "That it was generated on the same day",
      "That it is secret",
      "That it is prime"
     ],
     "why": "A swapped key lets an attacker read everything."
    }
   ],
   "practice": [
    {
     "q": "A thousand people want to message each other privately. How many key pairs are needed?",
     "a": "One thousand. With shared keys it would be 499,500."
    },
    {
     "q": "You lose your phone, and it held the only copy of your private key. What happens to old encrypted messages?",
     "a": "They cannot be opened, by you or anyone else. That is why backups and recovery need planning."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "person",
      0.4,
      1.4,
      "Asha",
      "A stranger to Ravi."
     ],
     [
      "p",
      "open",
      5,
      0,
      "Public key",
      "Ravi's open padlock. Anyone may take a copy."
     ],
     [
      "r",
      "person",
      9.6,
      1.4,
      "Ravi",
      "Made the pair and guards one half."
     ],
     [
      "k",
      "key",
      9.6,
      3.8,
      "Private key",
      "Never leaves Ravi's device."
     ],
     [
      "e",
      "spy",
      5,
      3.2,
      "Eavesdropper",
      "Has the padlock too. It does not help."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "r",
        "t": "p",
        "k": "open",
        "l": "padlock"
       }
      ],
      "Publish",
      "Ravi makes a pair and shares the public half with the world."
     ],
     [
      [
       {
        "f": "p",
        "t": "a",
        "k": "open",
        "l": "padlock"
       }
      ],
      "Take a copy",
      "Asha has never met Ravi. She only needs his public key."
     ],
     [
      [
       {
        "f": "a",
        "t": "r",
        "k": "lock",
        "l": "x7Q2"
       }
      ],
      "Lock and send",
      "Once it is locked, not even Asha can open it again."
     ],
     [
      [
       {
        "f": "k",
        "t": "r",
        "k": "key",
        "l": "unlock"
       },
       {
        "f": "a",
        "t": "e",
        "k": "lock",
        "l": "x7Q2"
       }
      ],
      "Only one key opens it",
      "Ravi's private key opens the message. The eavesdropper has the message and the padlock and is still stuck."
     ]
    ]
   },
   "intro": "Imagine giving out thousands of open padlocks. Anyone can snap one shut on a box and send it to you. Only you hold the key that opens them. You never had to meet the sender. // That is **asymmetric** encryption. Each person has a pair of keys, one to publish and one to guard. It overturned three thousand years of assuming that secrets need a shared secret first.",
   "obj": [
    "Explain what each key of a pair does",
    "Describe a trapdoor function",
    "Explain why real systems are hybrid"
   ],
   "code": {
    "h": "Hybrid encryption, step by step",
    "t": "sender:    fileKey = 32 random bytes\n           box     = AES-GCM(fileKey, file)\n           wrap    = publicEncrypt(Ravi.public, fileKey)\n           send wrap + box\nreceiver:  fileKey = privateDecrypt(Ravi.private, wrap)\n           file    = AES-GCM-open(fileKey, box)"
   },
   "demo": {
    "h": "Act out the padlock",
    "s": [
     "Give a friend an open padlock and keep its key",
     "Ask them to put a note in a box, snap the lock and hand it to a third person",
     "Confirm the third person cannot open it",
     "Open it yourself",
     "Now discuss: what if the third person had swapped the padlock for their own at the start?"
    ]
   },
   "apps": [
    "Secure email uses the recipient's public key",
    "SSH logins prove identity with a key pair and no password",
    "Passkeys keep one key pair for each website"
   ],
   "summary": "A key pair separates locking from opening, so strangers can write to you safely. In practice it protects a fast symmetric key, and its weak point is knowing whose key you hold.",
   "take": [
    "Public locks, private opens",
    "Private signs, public verifies",
    "Real systems are hybrid"
   ],
   "reading": [
    "Diffie and Hellman, New Directions in Cryptography, 1976",
    "Crypto by Steven Levy",
    "RFC 9180, Hybrid Public Key Encryption"
   ],
   "words": 857,
   "mins": 11
  },
  {
   "n": 26,
   "title": "RSA Algorithm",
   "desc": "Key generation, encryption and the arithmetic of a lock made from two primes.",
   "keys": "RSA, modulus, exponent, totient, OAEP, factoring",
   "lab": "rsa",
   "related": [
    17,
    18,
    76
   ],
   "sections": [
    {
     "h": "Making the keys",
     "t": "Choose primes p = 61 and q = 53. Multiply: n = 3,233. Compute φ = 60 × 52 = 3,120. Choose e = 17, which shares no factor with 3,120. Find d, its inverse: 17 × 2,753 = 46,801 = 15 × 3,120 + 1, so d = 2,753. Publish (n, e). Guard d, and destroy or guard p and q."
    },
    {
     "h": "Using them",
     "t": "To encrypt m = 65, compute 65¹⁷ mod 3,233 = 2,790. To decrypt, compute 2,790²⁷⁵³ mod 3,233 = 65. It works because raising to e and then d is the same as raising to ed, and ed is one more than a multiple of φ. Euler's theorem says the extra multiples do nothing."
    },
    {
     "h": "Safe use",
     "t": "This **textbook RSA** must never be used directly. The same message always gives the same result, so an attacker can encrypt guesses and compare. Tiny messages with small e can be undone with an ordinary cube root. **OAEP** padding mixes in randomness before encryption, and **PSS** does the same for signatures. Use at least 2,048-bit keys, and 3,072 for the long term. A large quantum computer would break RSA of any practical size."
    }
   ],
   "history": [
    {
     "y": "1973",
     "t": "Clifford Cocks finds an equivalent system at GCHQ, kept secret until 1997."
    },
    {
     "y": "1977",
     "t": "Rivest, Shamir and Adleman invent RSA, and Martin Gardner describes it in Scientific American."
    },
    {
     "y": "1994",
     "t": "The original 129-digit challenge is factored: The magic words are squeamish ossifrage."
    },
    {
     "y": "1998",
     "t": "Bleichenbacher shows an attack on older RSA padding."
    }
   ],
   "terms": [
    {
     "t": "RSA modulus",
     "d": "The product n of two secret primes, part of the public key."
    },
    {
     "t": "Public exponent",
     "d": "The number e used to encrypt or verify, often 65,537."
    },
    {
     "t": "OAEP",
     "d": "Padding that adds randomness before RSA encryption."
    },
    {
     "t": "Textbook RSA",
     "d": "The bare formula without padding, unsafe for real use."
    }
   ],
   "check": [
    {
     "q": "How does knowing p and q break the key?",
     "a": "They give φ, and then the extended Euclidean algorithm gives d from the public e."
    },
    {
     "q": "Why is 65,537 a popular exponent?",
     "a": "It is prime and has only two 1 bits, so raising to it is fast, while being large enough to avoid small-exponent problems."
    }
   ],
   "quiz": [
    {
     "q": "With p = 5 and q = 11, what is φ(n)?",
     "a": "40",
     "w": [
      "55",
      "16",
      "54"
     ],
     "why": "(5 − 1) × (11 − 1) = 40."
    },
    {
     "q": "Which values make the public key?",
     "a": "n and e",
     "w": [
      "p and q",
      "n and d",
      "e and d"
     ],
     "why": "They are published. The rest stays private."
    },
    {
     "q": "What does OAEP prevent?",
     "a": "Identical messages producing identical ciphertext",
     "w": [
      "Factoring",
      "An attacker from measuring the length of the key",
      "Slow decryption"
     ],
     "why": "Randomness makes each encryption different."
    },
    {
     "q": "RSA security rests on the difficulty of",
     "a": "factoring n",
     "w": [
      "multiplying primes",
      "finding large primes",
      "computing remainders"
     ],
     "why": "If n is factored, the private key follows."
    },
    {
     "q": "What is the smallest RSA key size considered acceptable today?",
     "a": "2,048 bits",
     "w": [
      "512 bits",
      "1,024 bits",
      "256 bits"
     ],
     "why": "Shorter keys are within or near reach of determined attackers."
    }
   ],
   "practice": [
    {
     "q": "For p = 3, q = 11, e = 7, find d.",
     "a": "φ = 20. 7 × 3 = 21 leaves 1, so d = 3."
    },
    {
     "q": "Using that key, encrypt 4.",
     "a": "4⁷ = 16,384 and mod 33 it is 16. Check: 16³ = 4,096, which leaves 4."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "dice",
      0.4,
      0,
      "61 and 53",
      "Secret primes."
     ],
     [
      "n",
      "doc",
      4,
      0,
      "n = 3233",
      "The public modulus."
     ],
     [
      "d",
      "key",
      0.4,
      3.2,
      "d = 2753",
      "The private exponent."
     ],
     [
      "a",
      "woman",
      9.8,
      0,
      "Asha",
      "Knows only n and e = 17."
     ],
     [
      "c",
      "lock",
      6.4,
      3.2,
      "2790",
      "The ciphertext."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "n",
        "k": "open",
        "l": "61 x 53"
       },
       {
        "f": "p",
        "t": "d",
        "k": "key",
        "l": "phi"
       }
      ],
      "Make the pair",
      "The primes give both the modulus and, through φ, the private exponent."
     ],
     [
      [
       {
        "f": "n",
        "t": "a",
        "k": "open",
        "l": "3233, 17"
       }
      ],
      "Publish",
      "Asha gets n and e. Nothing here reveals the primes in practice."
     ],
     [
      [
       {
        "f": "a",
        "t": "c",
        "k": "lock",
        "l": "65^17"
       }
      ],
      "Lock",
      "She computes 65 to the power 17 and keeps the remainder: 2,790."
     ],
     [
      [
       {
        "f": "c",
        "t": "d",
        "k": "lock",
        "l": "2790^2753"
       },
       {
        "f": "d"
       }
      ],
      "Open",
      "The private exponent brings back 65."
     ]
    ]
   },
   "intro": "In April 1977 Ron Rivest lay awake after a long evening and wrote out an idea that he, Adi Shamir and Leonard Adleman had chased for months. By morning he had a paper. The scheme took their initials. // You already know all the mathematics: primes, remainders and Euclid's algorithm. Here they come together.",
   "obj": [
    "Generate a small RSA key pair",
    "Encrypt and decrypt a number",
    "Explain why padding is essential"
   ],
   "code": {
    "h": "RSA with small numbers",
    "t": "p = 61, q = 53\nn   = p * q             = 3233\nphi = (p - 1) * (q - 1) = 3120\ne   = 17\nd   = inverse(17, 3120) = 2753\nencrypt 65:    65^17   mod 3233 = 2790\ndecrypt 2790:  2790^2753 mod 3233 = 65"
   },
   "demo": {
    "h": "Make your own pair",
    "s": [
     "Open the lab and choose two primes",
     "Check n and φ on a calculator",
     "Confirm that e × d leaves remainder 1 when divided by φ",
     "Encrypt your age and write down the result",
     "Swap primes and see that the old ciphertext no longer opens"
    ]
   },
   "apps": [
    "Many website certificates carry RSA keys",
    "Software and document signing often uses RSA",
    "Some smart cards and hardware tokens hold RSA private keys"
   ],
   "summary": "RSA joins two primes into a public modulus and hides the matching exponent. It is correct by Euler's theorem, secure while factoring is hard, and safe only with proper padding.",
   "take": [
    "Publish n and e, protect d",
    "Factoring n reveals everything",
    "Never use RSA without modern padding"
   ],
   "reading": [
    "Rivest, Shamir and Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems, 1978",
    "Dan Boneh, Twenty Years of Attacks on the RSA Cryptosystem",
    "RFC 8017, PKCS #1"
   ],
   "words": 776,
   "mins": 10
  },
  {
   "n": 27,
   "title": "Elliptic Curve Cryptography",
   "desc": "Adding points on a curve: small keys with the strength of much larger RSA.",
   "keys": "ECC, curve, point addition, secp256k1, X25519, ECDSA",
   "lab": "dh",
   "related": [
    16,
    30,
    53
   ],
   "sections": [
    {
     "h": "The curve",
     "t": "An elliptic curve is the set of points satisfying `y² = x³ + ax + b`. To add P and Q, draw a line through them. It meets the curve once more. Reflect that point across the horizontal axis and you have P + Q. To double a point, use the tangent. These rules behave like ordinary addition: order does not matter, and there is a zero."
    },
    {
     "h": "The one-way step",
     "t": "Start at a public point G. Compute 2G, 4G, 8G by doubling, and combine them to reach dG for a 256-bit number d in a few hundred steps. Given only G and dG, nobody knows a quick way to find d. This is the **elliptic curve discrete logarithm problem**. In practice the coordinates are taken modulo a large prime, so the smooth curve becomes a scatter of points and gives no visual clue."
    },
    {
     "h": "Why smaller keys?",
     "t": "Clever index methods speed up factoring and ordinary discrete logs, but they do not work on well-chosen curves. The best general attack takes about the square root of the group size, so 256 bits gives 128-bit security. Popular curves are P-256, Curve25519 and Bitcoin's secp256k1. Like RSA, all of them would fall to a large quantum computer."
    }
   ],
   "history": [
    {
     "y": "1985",
     "t": "Neal Koblitz and Victor Miller independently propose elliptic curves for cryptography."
    },
    {
     "y": "2005",
     "t": "Bernstein designs Curve25519 for speed and safe implementation."
    },
    {
     "y": "2009",
     "t": "Bitcoin launches using the curve secp256k1."
    },
    {
     "y": "2010",
     "t": "Hackers show that Sony used the same signing number twice, exposing a PlayStation 3 key."
    }
   ],
   "terms": [
    {
     "t": "Elliptic curve",
     "d": "A curve of the form y² = x³ + ax + b, whose points can be added."
    },
    {
     "t": "Base point",
     "d": "The agreed public starting point G."
    },
    {
     "t": "Scalar multiplication",
     "d": "Adding a point to itself d times to get dG."
    },
    {
     "t": "Curve25519",
     "d": "A widely used curve designed for fast, safe key exchange."
    }
   ],
   "check": [
    {
     "q": "What are the private and public keys?",
     "a": "The private key is the number d. The public key is the point dG."
    },
    {
     "q": "Why does Sony's mistake matter?",
     "a": "An ECDSA signature needs a fresh secret number each time. Two signatures with the same number let anyone solve for the private key."
    }
   ],
   "quiz": [
    {
     "q": "A 256-bit curve key is about as strong as RSA with",
     "a": "3,072 bits",
     "w": [
      "256 bits",
      "512 bits",
      "15,360 bits"
     ],
     "why": "Both give roughly 128-bit security."
    },
    {
     "q": "What is hard to find?",
     "a": "d, given G and dG",
     "w": [
      "dG, given d and G",
      "2G, given G",
      "The equation of the curve"
     ],
     "why": "That is the elliptic curve discrete logarithm problem."
    },
    {
     "q": "After drawing the line through P and Q, you",
     "a": "reflect the third point across the axis",
     "w": [
      "take the midpoint",
      "measure its length",
      "use the midpoint between the two points"
     ],
     "why": "The reflection gives P + Q."
    },
    {
     "q": "Which curve does Bitcoin use?",
     "a": "secp256k1",
     "w": [
      "P-256",
      "Curve448",
      "Curve25519"
     ],
     "why": "It was picked by Bitcoin's creator in the first release."
    },
    {
     "q": "Why are curves popular on phones?",
     "a": "Smaller keys and faster operations",
     "w": [
      "They resist quantum computers",
      "They need no random numbers",
      "They are secret"
     ],
     "why": "Less data and power for equal strength."
    }
   ],
   "practice": [
    {
     "q": "On the toy curve, what is 20G?",
     "a": "The cycle has length 19, so 20G = 1G = (5, 1)."
    },
    {
     "q": "Check that (6, 3) lies on y² = x³ + 2x + 2 mod 17.",
     "a": "9 on the left. 216 + 12 + 2 = 230 = 13 × 17 + 9 on the right. They match."
    }
   ],
   "scene": {
    "n": [
     [
      "g",
      "coin",
      0.4,
      1.6,
      "Base point G",
      "Public and the same for everyone."
     ],
     [
      "d",
      "key",
      3.6,
      3.6,
      "Secret d",
      "A random 256-bit number."
     ],
     [
      "c",
      "curve",
      4.4,
      0,
      "The curve",
      "Points hop around it as you add G."
     ],
     [
      "p",
      "doc",
      8,
      1.6,
      "Point dG",
      "The public key."
     ],
     [
      "s",
      "spy",
      9.8,
      3.6,
      "Attacker",
      "Knows G and dG, wants d."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "g",
        "t": "c",
        "k": "open",
        "l": "G"
       }
      ],
      "Start at G",
      "Everyone uses the same starting point."
     ],
     [
      [
       {
        "f": "d",
        "t": "c",
        "k": "key",
        "l": "d times"
       }
      ],
      "Hop d times",
      "Doubling reaches the end in a few hundred steps, even though d has 78 digits."
     ],
     [
      [
       {
        "f": "c",
        "t": "p",
        "k": "open",
        "l": "dG"
       }
      ],
      "Publish the landing place",
      "The final point is the public key."
     ],
     [
      [
       {
        "f": "p",
        "t": "s",
        "k": "open",
        "l": "dG"
       },
       {
        "f": "s",
        "t": "d",
        "k": "bad",
        "l": "how many?"
       }
      ],
      "No way back",
      "The landing point does not show how many hops were made. The best known attack needs about 2¹²⁸ steps."
     ]
    ]
   },
   "intro": "A 256-bit elliptic curve key is about as strong as a 3,072-bit RSA key. It fits in a line of text. That is why phones, Bitcoin and most secure websites use curves. // The idea sounds odd at first: take a curve, define a way to *add* two of its points, and build a lock from doing it an enormous number of times.",
   "obj": [
    "Describe point addition",
    "State the hard problem behind ECC",
    "Compare key sizes with RSA"
   ],
   "code": {
    "h": "A toy curve: y^2 = x^3 + 2x + 2 (mod 17), G = (5, 1)",
    "t": "1G = (5, 1)      2G = (6, 3)      3G = (10, 6)\n4G = (3, 1)      5G = (9, 16)     6G = (16, 13)\n...\n19G = the zero point, and the cycle begins again\nCheck G: 1^2 = 1 and 125 + 10 + 2 = 137 = 8 x 17 + 1"
   },
   "demo": {
    "h": "Add points with a ruler",
    "s": [
     "Sketch the curve y² = x³ − 3x + 5 on squared paper",
     "Mark two points P and Q on it",
     "Draw the line through them and find the third crossing",
     "Reflect that point to the other side of the horizontal axis",
     "Add P again and watch the result jump about with no obvious pattern"
    ]
   },
   "apps": [
    "Signal and WhatsApp agree keys with X25519",
    "Bitcoin and Ethereum sign with secp256k1",
    "The chip in an e-passport can use curve signatures"
   ],
   "summary": "Elliptic curves turn repeated point addition into a one-way function. Their hard problem resists known shortcuts, which allows short keys, though not against quantum attack.",
   "take": [
    "Private key is a number, public key is a point",
    "256-bit curves give 128-bit security",
    "Signing numbers must never repeat"
   ],
   "reading": [
    "Elliptic Curves: Number Theory and Cryptography by Lawrence Washington",
    "Daniel Bernstein, Curve25519, 2006",
    "Andrea Corbellini, Elliptic Curve Cryptography: a gentle introduction"
   ],
   "words": 855,
   "mins": 11
  },
  {
   "n": 28,
   "title": "Hash Functions",
   "desc": "SHA-256, SHA-3 and the art of the digital fingerprint.",
   "keys": "hash, SHA-256, SHA-3, digest, collision, avalanche, HMAC",
   "lab": "hash",
   "related": [
    29,
    42,
    56
   ],
   "sections": [
    {
     "h": "Three properties",
     "t": "**Preimage resistance**: given a hash, you cannot find an input that produces it. **Second-preimage resistance**: given one input, you cannot find another with the same hash. **Collision resistance**: you cannot find any two inputs that match. Collisions must exist, since inputs are unlimited and outputs are not. The claim is that nobody can find one."
    },
    {
     "h": "How SHA-256 works",
     "t": "The message is padded and cut into 512-bit blocks. A 256-bit state starts from fixed constants. Each block is mixed in through 64 rounds of shifts, additions and XORs. The final state is the hash. **SHA-3** uses a different design called a sponge, which absorbs input into a large state and then squeezes out the result. It is a backup in case SHA-2 is ever weakened."
    },
    {
     "h": "What a hash is not",
     "t": "It is not encryption, because there is no key and no way back. It does not hide guessable data: hash every phone number in a country and you can look up any one of them. To prove a message came from someone who shares a key, use **HMAC**, which mixes a key into the hash. Do not use MD5 or SHA-1, for which collisions have been made."
    }
   ],
   "history": [
    {
     "y": "1991",
     "t": "Rivest publishes MD5."
    },
    {
     "y": "2001",
     "t": "NIST publishes SHA-256."
    },
    {
     "y": "2004",
     "t": "Xiaoyun Wang's team demonstrates MD5 collisions."
    },
    {
     "y": "2015",
     "t": "SHA-3 becomes a standard after a public contest won by Keccak."
    }
   ],
   "terms": [
    {
     "t": "Hash function",
     "d": "A function that turns data of any size into a short fixed-size value."
    },
    {
     "t": "Collision",
     "d": "Two different inputs with the same hash."
    },
    {
     "t": "Avalanche effect",
     "d": "A tiny change in input alters about half the output bits."
    },
    {
     "t": "HMAC",
     "d": "A code made from a hash and a secret key that proves integrity and origin."
    }
   ],
   "check": [
    {
     "q": "Why is hashing a phone number poor protection?",
     "a": "There are few possible numbers, so an attacker hashes them all and compares."
    },
    {
     "q": "If collisions must exist, why is SHA-256 trusted?",
     "a": "Finding one would take about 2¹²⁸ attempts, which is out of reach."
    }
   ],
   "quiz": [
    {
     "q": "How long is a SHA-256 output?",
     "a": "256 bits, or 64 hex digits",
     "w": [
      "256 characters",
      "It depends on the input",
      "128 bits"
     ],
     "why": "Every input gives the same output size."
    },
    {
     "q": "Which property says you cannot find any two matching inputs?",
     "a": "Collision resistance",
     "w": [
      "Preimage resistance",
      "Avalanche",
      "Compression"
     ],
     "why": "It is the strongest of the three demands."
    },
    {
     "q": "Which should not be used for new signatures?",
     "a": "MD5",
     "w": [
      "SHA-256",
      "SHA-3-256",
      "SHA-512"
     ],
     "why": "Collisions for MD5 can be made in seconds."
    },
    {
     "q": "What does HMAC add to a hash?",
     "a": "A secret key",
     "w": [
      "Encryption",
      "A timestamp",
      "Compression"
     ],
     "why": "Only holders of the key can produce or check it."
    },
    {
     "q": "Changing one input bit should change about",
     "a": "half of the output bits",
     "w": [
      "one output bit",
      "all the output bits",
      "none"
     ],
     "why": "This is the avalanche effect."
    }
   ],
   "practice": [
    {
     "q": "A download is 4 GB and its published hash matches yours. What have you learned, and what have you assumed?",
     "a": "The file is identical to the one the publisher hashed. You assumed that the page showing the hash was genuine."
    },
    {
     "q": "About how many attempts find a collision in a hash of 40 bits?",
     "a": "About 2²⁰, or one million."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "doc",
      0.4,
      0,
      "Pay Asha 100",
      "The original order."
     ],
     [
      "b",
      "doc",
      0.4,
      3.2,
      "Pay Asha 900",
      "One digit altered."
     ],
     [
      "h",
      "funnel",
      4.4,
      1.6,
      "SHA-256",
      "64 rounds of mixing for each block."
     ],
     [
      "x",
      "finger",
      8,
      0,
      "Print A",
      "64 hex digits."
     ],
     [
      "y",
      "finger",
      8,
      3.2,
      "Print B",
      "Looks nothing like A."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "h",
        "k": "open",
        "l": "100"
       },
       {
        "f": "h",
        "t": "x",
        "k": "open",
        "l": "print"
       }
      ],
      "Take a print",
      "Any size goes in. 256 bits come out."
     ],
     [
      [
       {
        "f": "b",
        "t": "h",
        "k": "open",
        "l": "900"
       },
       {
        "f": "h",
        "t": "y",
        "k": "open",
        "l": "print"
       }
      ],
      "Change one digit",
      "About half of the output bits flip. The edit cannot be hidden."
     ],
     [
      [
       {
        "f": "x",
        "t": "y",
        "k": "open",
        "l": "equal?"
       }
      ],
      "Compare",
      "Checking two short prints replaces comparing two long files."
     ],
     [
      [
       {
        "f": "x",
        "t": "h",
        "k": "bad",
        "l": "reverse?"
       }
      ],
      "No way back",
      "The input was crushed down. There is no key and nothing to unlock."
     ]
    ]
   },
   "intro": "Feed the whole of Wikipedia into SHA-256 and out come 64 hex digits. Change one comma and all 64 look different. Nobody can take those digits and rebuild the text, and nobody has ever found two texts that share them. // A cryptographic **hash** is a fingerprint for data. It is quietly at work in passwords, signatures, software updates and Bitcoin.",
   "obj": [
    "State the three properties of a good hash",
    "Explain the avalanche effect",
    "Tell a hash from encryption"
   ],
   "code": {
    "h": "Fingerprint text in the browser",
    "t": "async function sha256(text) {\n  const bytes = new TextEncoder().encode(text);\n  const hash = await crypto.subtle.digest(\"SHA-256\", bytes);\n  return [...new Uint8Array(hash)]\n    .map(b => b.toString(16).padStart(2, \"0\")).join(\"\");\n}\nawait sha256(\"abc\")\n// ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
   },
   "demo": {
    "h": "Trigger an avalanche",
    "s": [
     "Open the lab and type the same sentence in both boxes",
     "Confirm that no bits differ",
     "Change one letter in the second box",
     "Read the count of changed bits, which should be near 128",
     "Try ten different changes and see how far from half the count strays"
    ]
   },
   "apps": [
    "Git names every version of a project by its hash",
    "Download pages list hashes so you can check a file",
    "Cloud storage spots duplicate files by comparing hashes"
   ],
   "summary": "A hash turns any data into a fixed fingerprint that cannot be reversed or matched on purpose. It detects change, supports signatures and needs a key added before it can prove origin.",
   "take": [
    "Hashing is one way and has no key",
    "Small input spaces can be searched",
    "Retire MD5 and SHA-1"
   ],
   "reading": [
    "FIPS 180-4, Secure Hash Standard",
    "FIPS 202, SHA-3 Standard",
    "Stevens and others, The First Collision for Full SHA-1, 2017"
   ],
   "words": 750,
   "mins": 10
  },
  {
   "n": 29,
   "title": "Digital Signatures",
   "desc": "Proving who wrote a message and that nobody changed it.",
   "keys": "signature, sign, verify, ECDSA, Ed25519, non-repudiation",
   "lab": "signature",
   "related": [
    28,
    26,
    36
   ],
   "sections": [
    {
     "h": "Sign the fingerprint",
     "t": "The signer hashes the document, then applies the private key to the hash. The result is attached to the document. The checker hashes the document again and uses the public key to test that the signature matches. If it does, the document is unchanged and was signed by the holder of that private key."
    },
    {
     "h": "What it proves",
     "t": "A signature gives **integrity**, **authenticity** and **non-repudiation**, which means the signer cannot easily deny it later. It does not hide the content, so encrypt too if you need secrecy. It does not show *when* the signing happened without a trusted timestamp, and it says nothing about whether the content is true. A stolen key signs as well as an honest one."
    },
    {
     "h": "The common schemes",
     "t": "**RSA-PSS** gives large signatures that are quick to check. **ECDSA** gives short ones but needs a fresh random number each time, and a repeat reveals the key. **Ed25519** derives that number from the message, which removes the danger. **ML-DSA** is the new standard designed to resist quantum computers, with signatures of about 2,400 to 4,600 bytes."
    }
   ],
   "history": [
    {
     "y": "1976",
     "t": "Diffie and Hellman describe the idea of a digital signature."
    },
    {
     "y": "1994",
     "t": "The US adopts the Digital Signature Standard."
    },
    {
     "y": "2000",
     "t": "India's Information Technology Act gives legal recognition to digital signatures."
    },
    {
     "y": "2024",
     "t": "NIST standardises ML-DSA and SLH-DSA."
    }
   ],
   "terms": [
    {
     "t": "Digital signature",
     "d": "A value made with a private key that proves origin and integrity."
    },
    {
     "t": "Verification",
     "d": "Checking a signature with the signer's public key."
    },
    {
     "t": "Non-repudiation",
     "d": "The signer cannot credibly deny having signed."
    },
    {
     "t": "Ed25519",
     "d": "A modern signature scheme on an elliptic curve, designed to avoid common mistakes."
    }
   ],
   "check": [
    {
     "q": "Why hash before signing?",
     "a": "The hash is short and fixed in size, so signing is fast for any document, and it also blocks tricks that exploit the raw mathematics."
    },
    {
     "q": "Why can an HMAC not provide non-repudiation?",
     "a": "Both parties hold the same key, so either could have made the code."
    }
   ],
   "quiz": [
    {
     "q": "Which key creates a signature?",
     "a": "The signer's private key",
     "w": [
      "The signer's public key",
      "The reader's public key",
      "A shared password"
     ],
     "why": "Only the holder of the private key can sign."
    },
    {
     "q": "A valid signature does NOT show that",
     "a": "the content is true",
     "w": [
      "the document is unchanged",
      "the key holder signed it",
      "the hash matches"
     ],
     "why": "You can sign a false statement."
    },
    {
     "q": "What happens if one letter of a signed file changes?",
     "a": "Verification fails",
     "w": [
      "The signature updates itself",
      "Nothing",
      "The file becomes encrypted"
     ],
     "why": "The new hash no longer matches."
    },
    {
     "q": "What is the danger in ECDSA?",
     "a": "Reusing the random signing number",
     "w": [
      "Large signatures",
      "Signing two documents on the same day",
      "Public keys being visible"
     ],
     "why": "Two signatures with the same number reveal the private key."
    },
    {
     "q": "Which adds secrecy to a signed message?",
     "a": "Encryption",
     "w": [
      "A longer signature",
      "A timestamp",
      "A second hash"
     ],
     "why": "A signature leaves the content readable."
    }
   ],
   "practice": [
    {
     "q": "Asha signs a contract and later claims her key was stolen the day before. What extra evidence would help?",
     "a": "A trusted timestamp on the signature, and a record of when she reported the key as stolen."
    },
    {
     "q": "Choose signature or HMAC: a server checks its own cookies; a company publishes software.",
     "a": "HMAC for the cookies, since one party makes and checks them. A signature for the software, since anyone must be able to check it."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "woman",
      0.4,
      0,
      "Asha",
      "Holds the private key."
     ],
     [
      "h",
      "finger",
      3.6,
      1.7,
      "Fingerprint",
      "The hash of her letter."
     ],
     [
      "s",
      "signed",
      6.6,
      0,
      "Signed letter",
      "The letter plus the signature."
     ],
     [
      "r",
      "person",
      10,
      1.7,
      "Ravi",
      "Holds Asha's public key."
     ],
     [
      "m",
      "spy",
      6.6,
      3.5,
      "Tamperer",
      "Can change the letter but cannot sign."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "h",
        "k": "open",
        "l": "letter"
       }
      ],
      "Take the fingerprint",
      "The letter is hashed to 256 bits."
     ],
     [
      [
       {
        "f": "h",
        "t": "s",
        "k": "key",
        "l": "private key"
       }
      ],
      "Sign it",
      "Asha's private key seals the fingerprint. The seal is attached to the letter."
     ],
     [
      [
       {
        "f": "s",
        "t": "r",
        "k": "open",
        "l": "letter + seal"
       },
       {
        "f": "r"
       }
      ],
      "Check it",
      "Ravi hashes the letter himself and compares it with what the public key reveals."
     ],
     [
      [
       {
        "f": "m",
        "t": "s",
        "k": "bad",
        "l": "50,000"
       }
      ],
      "Tampering shows",
      "One changed figure gives a different fingerprint. The old seal no longer fits, and only Asha can make a new one."
     ]
    ]
   },
   "intro": "An ink signature looks the same on every page, so it can be copied. A digital signature is different for every document. Move it to another file and it fails. Alter one letter and it fails. // It rests on two ideas you have met: a hash to capture the document, and a private key that only one person holds.",
   "obj": [
    "Describe signing and verifying",
    "Say what a signature proves and what it does not",
    "Tell signatures from MACs"
   ],
   "code": {
    "h": "Sign and verify in the browser",
    "t": "const pair = await crypto.subtle.generateKey(\n  { name: \"ECDSA\", namedCurve: \"P-256\" }, false, [\"sign\", \"verify\"]);\nconst data = new TextEncoder().encode(\"I agree to 5,000 rupees\");\nconst how = { name: \"ECDSA\", hash: \"SHA-256\" };\nconst sig = await crypto.subtle.sign(how, pair.privateKey, data);\nawait crypto.subtle.verify(how, pair.publicKey, sig, data);   // true"
   },
   "demo": {
    "h": "Forge a contract and fail",
    "s": [
     "Open the lab and sign the letter",
     "Verify it and see that it is valid",
     "On the receiver's side change 5,000 to 50,000",
     "Verify again and read the result",
     "Put it back exactly and check that it is valid once more"
    ]
   },
   "apps": [
    "App stores refuse updates whose signature does not match",
    "Tax and company filings in India are often signed digitally",
    "Every Bitcoin payment carries a signature"
   ],
   "summary": "A digital signature locks a document's fingerprint with a private key. Anyone can check it, nobody can move it to another document, and it proves origin and integrity but not truth or secrecy.",
   "take": [
    "Private signs, public verifies",
    "A signature is bound to one exact document",
    "Protect the key, since theft equals forgery"
   ],
   "reading": [
    "FIPS 186-5, Digital Signature Standard",
    "RFC 8032, Ed25519",
    "Information Technology Act, 2000, sections 3 and 3A"
   ],
   "words": 804,
   "mins": 10
  },
  {
   "n": 30,
   "title": "Key Exchange",
   "desc": "Diffie-Hellman: agreeing on a secret while everyone listens.",
   "keys": "Diffie-Hellman, ECDH, ephemeral, forward secrecy, X25519, shared secret",
   "lab": "dh",
   "related": [
    16,
    25,
    35
   ],
   "sections": [
    {
     "h": "Mixing paint",
     "t": "Picture a public tin of yellow. Asha secretly mixes in red and Ravi secretly mixes in blue. They swap tins in public. Each adds their own secret colour to the other's tin, and both end up with yellow, red and blue. A watcher saw yellow, orange and green and cannot un-mix them."
    },
    {
     "h": "The real numbers",
     "t": "Use a public prime p = 23 and base g = 5. Asha picks a = 6 and sends 5⁶ mod 23 = 8. Ravi picks b = 15 and sends 5¹⁵ mod 23 = 19. Asha computes 19⁶ mod 23 = 2. Ravi computes 8¹⁵ mod 23 = 2. Both reached 5⁹⁰ mod 23. The listener has 23, 5, 8 and 19, and would need a discrete logarithm to go further."
    },
    {
     "h": "Two cautions",
     "t": "Basic Diffie-Hellman does not say *who* you agreed with. An active attacker in the middle can run one exchange with each side. The cure is to sign the exchanged values, as TLS does. And keys should be **ephemeral**: made fresh for each session and then deleted. If a server's long-term key leaks next year, recordings of last year's sessions stay sealed. That is **forward secrecy**."
    }
   ],
   "history": [
    {
     "y": "1974",
     "t": "Ralph Merkle devises puzzles that let strangers agree on a key."
    },
    {
     "y": "1976",
     "t": "Diffie and Hellman publish their exchange."
    },
    {
     "y": "2015",
     "t": "The Logjam attack shows that shared 1,024-bit primes are within a state's reach."
    },
    {
     "y": "2018",
     "t": "TLS 1.3 makes ephemeral key exchange standard for certificate-based connections."
    }
   ],
   "terms": [
    {
     "t": "Diffie-Hellman",
     "d": "A method for two parties to form a shared secret over an open channel."
    },
    {
     "t": "Ephemeral key",
     "d": "A key made for one session and then destroyed."
    },
    {
     "t": "Forward secrecy",
     "d": "Past sessions stay safe even if a long-term key leaks later."
    },
    {
     "t": "ECDH",
     "d": "Diffie-Hellman carried out with points on an elliptic curve."
    }
   ],
   "check": [
    {
     "q": "Why do both sides get the same number?",
     "a": "(gᵃ)ᵇ and (gᵇ)ᵃ are both g to the power ab."
    },
    {
     "q": "Does the exchange encrypt anything?",
     "a": "No. It produces a shared secret, from which a key for a symmetric cipher is derived."
    }
   ],
   "quiz": [
    {
     "q": "In the example with g = 5 and p = 23, what does Asha send for a = 6?",
     "a": "8",
     "w": [
      "6",
      "19",
      "2"
     ],
     "why": "5⁶ mod 23 = 8."
    },
    {
     "q": "Which attack does plain Diffie-Hellman not stop?",
     "a": "An active attacker in the middle",
     "w": [
      "A passive listener",
      "A slow computer",
      "A listener who records every message"
     ],
     "why": "It does not authenticate the parties."
    },
    {
     "q": "What gives forward secrecy?",
     "a": "Deleting fresh keys after each session",
     "w": [
      "Using longer passwords",
      "Encrypting each message twice in a row",
      "Keeping one key forever"
     ],
     "why": "A later leak then reveals nothing about earlier sessions."
    },
    {
     "q": "What would a listener have to solve?",
     "a": "A discrete logarithm",
     "w": [
      "A frequency count",
      "A hash collision",
      "A square root"
     ],
     "why": "They must find the exponent behind a public value."
    },
    {
     "q": "What happens to the shared secret in practice?",
     "a": "It is fed into a key derivation function",
     "w": [
      "It is sent to the certificate authority",
      "It is printed on the certificate",
      "It is used as a password"
     ],
     "why": "HKDF or similar turns it into proper keys."
    }
   ],
   "practice": [
    {
     "q": "With p = 11 and g = 2, Asha picks 4 and Ravi picks 3. Find the shared secret.",
     "a": "Asha sends 16 mod 11 = 5. Ravi sends 8. 8⁴ = 4,096 mod 11 = 4 and 5³ = 125 mod 11 = 4."
    },
    {
     "q": "Why can a recording made today be a future risk even with forward secrecy?",
     "a": "A large quantum computer could solve the discrete logarithm from the recorded values. New hybrid exchanges add a quantum-safe part."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "woman",
      0.4,
      0,
      "Asha",
      "Private number 6."
     ],
     [
      "b",
      "person",
      9.6,
      0,
      "Ravi",
      "Private number 15."
     ],
     [
      "e",
      "spy",
      5,
      1.8,
      "Listener",
      "Hears 23, 5, 8 and 19."
     ],
     [
      "x",
      "key",
      0.4,
      3.2,
      "Secret 2",
      "Asha's result."
     ],
     [
      "y",
      "key",
      9.6,
      3.2,
      "Secret 2",
      "Ravi's result."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "open",
        "l": "8"
       }
      ],
      "Asha sends 8",
      "5 to the power 6, wrapped at 23. The 6 stays private."
     ],
     [
      [
       {
        "f": "b",
        "t": "a",
        "k": "open",
        "l": "19"
       }
      ],
      "Ravi sends 19",
      "5 to the power 15, wrapped at 23. The 15 stays private."
     ],
     [
      [
       {
        "f": "a",
        "t": "x",
        "k": "key",
        "l": "19^6"
       },
       {
        "f": "b",
        "t": "y",
        "k": "key",
        "l": "8^15"
       }
      ],
      "Both reach 2",
      "Each raises what arrived to their own private power."
     ],
     [
      [
       {
        "f": "a",
        "t": "e",
        "k": "open",
        "l": "8"
       },
       {
        "f": "b",
        "t": "e",
        "k": "open",
        "l": "19"
       },
       {
        "f": "e"
       }
      ],
      "The listener is stuck",
      "Multiplying 8 and 19 does not give 2. He would have to undo a power, which is hard at real sizes."
     ]
    ]
   },
   "intro": "Asha and Ravi have never met. Every word they say to each other is overheard. Can they end the conversation sharing a secret that the listener does not know? // For most of history the answer was thought to be no. In 1976 it became yes, and the method is short enough to do on paper.",
   "obj": [
    "Carry out a Diffie-Hellman exchange",
    "Explain the listener's problem",
    "Define forward secrecy"
   ],
   "code": {
    "h": "The exchange from the lesson",
    "t": "public:  p = 23, g = 5\nAsha:    a = 6    sends A = 5^6  mod 23 = 8\nRavi:    b = 15   sends B = 5^15 mod 23 = 19\nAsha:    B^a = 19^6  mod 23 = 2\nRavi:    A^b = 8^15  mod 23 = 2\nshared secret = 2, never sent"
   },
   "demo": {
    "h": "Be the listener",
    "s": [
     "Open the lab and choose the largest prime",
     "Hide the two secret sliders from a partner",
     "Read out only the numbers on the open wire",
     "Ask them to find Asha's secret by trying powers of 5",
     "Compare with the number of tries shown below the panel"
    ]
   },
   "apps": [
    "Every HTTPS visit begins with an elliptic curve version of this",
    "Signal refreshes keys with new exchanges during a chat",
    "VPN protocols such as WireGuard use X25519"
   ],
   "summary": "Diffie-Hellman lets strangers build a shared secret in public by combining private exponents. Signed and ephemeral, it opens nearly every secure connection on the web.",
   "take": [
    "The secret is computed, never sent",
    "Add authentication to stop a middleman",
    "Fresh keys protect the past"
   ],
   "reading": [
    "Diffie and Hellman, New Directions in Cryptography, 1976",
    "RFC 7748, Elliptic Curves for Security",
    "Adrian and others, Imperfect Forward Secrecy, 2015"
   ],
   "words": 835,
   "mins": 10
  }
 ],
 "title": "Modern Cryptography",
 "level": "Intermediate",
 "desc": "Block ciphers, public keys, hashes and signatures: the published algorithms that protect real systems.",
 "objectives": [
  "Explain how AES, RSA and elliptic curves work in outline",
  "Choose the right tool for secrecy, integrity or identity",
  "Recognise outdated algorithms"
 ],
 "prereq": [
  "XOR and binary, from chapters 14 and 15",
  "Modular arithmetic, from chapter 16"
 ],
 "outcomes": [
  "Trace a message through one AES round",
  "Generate a small RSA key pair by hand",
  "Say when to use a hash, a MAC or a signature"
 ]
});
