K.courses.push({
 "id": 2,
 "chapters": [
  {
   "n": 11,
   "title": "Substitution Ciphers",
   "desc": "Monoalphabetic substitution: 26 factorial keys and one fatal habit.",
   "keys": "monoalphabetic, keyword alphabet, Atbash, pigpen, affine",
   "lab": null,
   "related": [
    4,
    6,
    7
   ],
   "sections": [
    {
     "h": "Making the alphabet",
     "t": "To share a random alphabet you would have to memorise 26 letters. A keyword is easier. Write MONARCHY, then the unused letters in order: `MONARCHYBDEFGIJKLPQSTUVWXZ`. Place this under the normal alphabet. A becomes M, B becomes O, C becomes N. Both people need to remember only one word."
    },
    {
     "h": "How many keys?",
     "t": "The first letter can go to any of 26 places, the next to 25, then 24, down to 1. The product is 26!, about 4 × 10²⁶, or 88 bits. That is larger than DES. Yet DES falls to brute force and this falls to a pencil, which shows how different those two failures are."
    },
    {
     "h": "Family members",
     "t": "**Atbash** reverses the alphabet and appears in the Hebrew Bible. The **pigpen** cipher replaces letters with pieces of a grid and was used by Freemasons in the 1700s. The **affine** cipher uses arithmetic, `C = (aP + b) mod 26`, where a must share no factor with 26. New symbols look mysterious but change nothing: the counts are the same."
    }
   ],
   "history": [
    {
     "y": "c. 500 BCE",
     "t": "Hebrew scribes use Atbash, writing Sheshach for Babel in the Book of Jeremiah."
    },
    {
     "y": "c. 1467",
     "t": "Leon Battista Alberti describes a cipher disk that changes alphabet mid-message."
    },
    {
     "y": "18th century",
     "t": "Freemasons use the pigpen cipher for private records."
    }
   ],
   "terms": [
    {
     "t": "Monoalphabetic",
     "d": "Using one fixed substitution alphabet for the entire message."
    },
    {
     "t": "Atbash",
     "d": "A substitution that reverses the alphabet, so A becomes Z."
    },
    {
     "t": "Affine cipher",
     "d": "A substitution given by multiplying and adding modulo 26."
    },
    {
     "t": "Factorial",
     "d": "The product of all whole numbers from 1 up to n, written n!."
    }
   ],
   "check": [
    {
     "q": "Why must a in the affine cipher avoid sharing factors with 26?",
     "a": "Otherwise two different letters would map to the same one, and decryption would be impossible."
    },
    {
     "q": "Do unusual symbols make a cipher stronger?",
     "a": "No. An analyst simply relabels them and counts as usual."
    }
   ],
   "quiz": [
    {
     "q": "How many keys does general substitution have?",
     "a": "26!",
     "w": [
      "26²",
      "2²⁶",
      "26 × 25"
     ],
     "why": "Each letter takes one of the places still free."
    },
    {
     "q": "In Atbash, what does C become?",
     "a": "X",
     "w": [
      "F",
      "Z",
      "W"
     ],
     "why": "A to Z, B to Y, C to X."
    },
    {
     "q": "Removing spaces from the ciphertext",
     "a": "hides word lengths and slows the solver",
     "w": [
      "makes the cipher unbreakable",
      "makes letter counting impossible for the solver",
      "flattens letter counts"
     ],
     "why": "Short words are strong clues, so removing spaces helps a little."
    },
    {
     "q": "With the keyword MONARCHY, which letter follows Y in the cipher alphabet?",
     "a": "B",
     "w": [
      "A",
      "Z",
      "D"
     ],
     "why": "A is already used in the keyword, so the first unused letter is B."
    },
    {
     "q": "What do AES S-boxes have in common with this chapter?",
     "a": "They are substitution tables",
     "w": [
      "They use 26 letters",
      "They rely on keywords",
      "They are kept secret by the makers"
     ],
     "why": "The table is public and works on bytes, with mixing added around it."
    }
   ],
   "practice": [
    {
     "q": "Build the first ten letters of the cipher alphabet for the keyword ZEBRA.",
     "a": "Z E B R A C D F G H."
    },
    {
     "q": "How many values of a are allowed in an affine cipher mod 26?",
     "a": "Twelve: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25."
    }
   ],
   "scene": {
    "n": [
     [
      "k",
      "key",
      0.4,
      0,
      "MONARCHY",
      "One word that both people remember."
     ],
     [
      "t",
      "list",
      3.6,
      1.7,
      "Cipher alphabet",
      "The keyword, then the unused letters."
     ],
     [
      "p",
      "letter",
      3.6,
      3.6,
      "SECRET",
      "The plaintext."
     ],
     [
      "c",
      "doc",
      7,
      1.7,
      "QRNPRS",
      "E became R both times."
     ],
     [
      "s",
      "woman",
      10,
      0,
      "Solver",
      "Notices the repeated letter."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "k",
        "t": "t",
        "k": "key",
        "l": "MONARCHY"
       }
      ],
      "Fill the table",
      "Write the keyword, then every letter not yet used."
     ],
     [
      [
       {
        "f": "p",
        "t": "t",
        "k": "open",
        "l": "SECRET"
       },
       {
        "f": "t",
        "t": "c",
        "k": "lock",
        "l": "QRNPRS"
       }
      ],
      "Look up each letter",
      "S gives Q, E gives R, C gives N."
     ],
     [
      [
       {
        "f": "c",
        "t": "s",
        "k": "open",
        "l": "_R__R_"
       }
      ],
      "A pattern survives",
      "Both E's turned into R. The shape of the word can still be seen."
     ],
     [
      [
       {
        "f": "s",
        "t": "t",
        "k": "bad",
        "l": "R is E"
       }
      ],
      "Counting wins",
      "R is the tallest bar in a long text. The solver fills in the table without knowing the keyword."
     ]
    ]
   },
   "intro": "A Caesar cipher slides the alphabet. A general substitution cipher shuffles it, so A might become Q, B might become M, and so on without pattern. The number of possible shuffles is staggering. // Even so, newspapers print these as puzzles called cryptograms, and readers solve them over breakfast. This chapter shows how to build one well, and what no amount of shuffling can hide.",
   "obj": [
    "Build a cipher alphabet from a keyword",
    "Calculate the number of keys",
    "Compare variants such as Atbash and pigpen"
   ],
   "code": {
    "h": "Keyword alphabet in JavaScript",
    "t": "const alphabet = key =>\n  [...new Set(key.toUpperCase() + \"ABCDEFGHIJKLMNOPQRSTUVWXYZ\")].join(\"\");\n\nconst table = alphabet(\"MONARCHY\");\nconst enc = s => [...s].map(c => table[\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\".indexOf(c)]).join(\"\");\nenc(\"SECRET\")   // \"QRNPRS\""
   },
   "demo": {
    "h": "Create and test a keyword cipher",
    "s": [
     "Choose a keyword with no repeated letters",
     "Write the cipher alphabet beneath the normal one",
     "Encrypt a 60-word paragraph and keep the spaces",
     "Give it to a friend with a letter frequency table",
     "Repeat without spaces and compare how long each takes"
    ]
   },
   "apps": [
    "Cryptogram puzzles in newspapers and apps",
    "Historical research on enciphered diaries",
    "S-boxes in AES are substitution tables over 256 byte values, combined with mixing"
   ],
   "summary": "General substitution has a vast key space but leaves the statistics of the language untouched. Its value today is as one layer inside ciphers that also mix.",
   "take": [
    "A keyword makes a shuffled alphabet memorable",
    "Strange symbols add no strength",
    "Substitution needs diffusion beside it"
   ],
   "reading": [
    "Elementary Cryptanalysis by Abraham Sinkov",
    "The Codebreakers by David Kahn, chapter 4",
    "Book of Jeremiah 25:26, for Atbash"
   ],
   "words": 753,
   "mins": 10
  },
  {
   "n": 12,
   "title": "Transposition Ciphers",
   "desc": "Rearranging message characters with rails, columns and keywords.",
   "keys": "rail fence, columnar, permutation, double transposition",
   "lab": null,
   "related": [
    5,
    11,
    23
   ],
   "sections": [
    {
     "h": "Rail fence",
     "t": "Write the message in a zigzag over two or more rows, called rails, then read along each row. With two rails, WE ARE FOUND becomes `WAEON` then `ERFUD`. The key is the number of rails, so it is weak on its own, but it needs no equipment."
    },
    {
     "h": "Columnar transposition",
     "t": "Choose a keyword such as ZEBRA and write the message in rows beneath it. Number the columns by the alphabetical order of the keyword's letters: A, B, E, R, Z. Read the columns in that order. A five-letter keyword gives 5! = 120 orders, and longer keywords grow quickly: ten letters give over three million."
    },
    {
     "h": "Attack and defence",
     "t": "An analyst tests column widths and looks for good pairs. If one column sits beside another and gives TH, HE and AN, they were probably neighbours. Doing the operation twice, with two different keywords, breaks up those columns. **Double transposition** was hard enough that both sides used it in the field in wartime."
    }
   ],
   "history": [
    {
     "y": "1910s",
     "t": "The German army uses double columnar transposition, which French analysts learn to read."
    },
    {
     "y": "1940s",
     "t": "Resistance agents use poems as transposition keys, with risky results."
    },
    {
     "y": "2013",
     "t": "George Lasry solves a double transposition challenge set by Otto Leiberich and Klaus Schmeh."
    }
   ],
   "terms": [
    {
     "t": "Rail fence",
     "d": "A transposition written in a zigzag and read row by row."
    },
    {
     "t": "Columnar transposition",
     "d": "Writing in rows and reading columns in keyword order."
    },
    {
     "t": "Permutation",
     "d": "A rearrangement of a set of positions."
    },
    {
     "t": "Null",
     "d": "A meaningless letter added to fill a grid or mislead a reader."
    }
   ],
   "check": [
    {
     "q": "What is the weakness of filling spare cells with X?",
     "a": "It shows where the message ends and gives the analyst known letters."
    },
    {
     "q": "Why does double transposition resist column matching?",
     "a": "The second pass scatters each original column, so neighbouring letters no longer sit in tidy runs."
    }
   ],
   "quiz": [
    {
     "q": "Which cipher writes in a zigzag?",
     "a": "Rail fence",
     "w": [
      "Pigpen",
      "Vigenère",
      "Atbash"
     ],
     "why": "The letters climb and fall between the rails."
    },
    {
     "q": "For the keyword CAB, which column is read first?",
     "a": "The second, under A",
     "w": [
      "The first, under C",
      "The third, under B",
      "Any column"
     ],
     "why": "A is first in alphabetical order."
    },
    {
     "q": "How many column orders does a six-letter keyword allow?",
     "a": "720",
     "w": [
      "36",
      "120",
      "64"
     ],
     "why": "6! = 720."
    },
    {
     "q": "What do letter counts look like after transposition?",
     "a": "The same as the plaintext",
     "w": [
      "Completely flat",
      "Shifted by the key",
      "Flat, because the letters are spread out"
     ],
     "why": "No letter has been changed."
    },
    {
     "q": "A null is",
     "a": "a filler letter",
     "w": [
      "an unused key",
      "a blank message",
      "a repeated column"
     ],
     "why": "Nulls pad the grid or mislead an analyst."
    }
   ],
   "practice": [
    {
     "q": "Encrypt HELLO WORLD with two rails.",
     "a": "Rows H L O O L and E L W R D give HLOOLELWRD."
    },
    {
     "q": "Decrypt HAETTC, made with the keyword CAB and two rows.",
     "a": "A is read first, then B, then C, so HA goes under A, ET under B and TC under C. The rows read THE and CAT."
    }
   ],
   "scene": {
    "n": [
     [
      "m",
      "letter",
      0.4,
      0,
      "Message",
      "WEAREDISCOVERED."
     ],
     [
      "k",
      "key",
      3.6,
      2.8,
      "ZEBRA",
      "Alphabetical order gives 5, 3, 2, 4, 1."
     ],
     [
      "g",
      "grid",
      5,
      0,
      "Grid",
      "Rows go in, columns come out."
     ],
     [
      "c",
      "doc",
      9.8,
      0,
      "Ciphertext",
      "EODASREIERCEWDV."
     ],
     [
      "a",
      "spy",
      9.8,
      2.8,
      "Analyst",
      "Pairs columns and looks for TH, HE, AN."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "m",
        "t": "g",
        "k": "open",
        "l": "WEARE"
       }
      ],
      "Write in rows",
      "Five letters to a row beneath the keyword."
     ],
     [
      [
       {
        "f": "k",
        "t": "g",
        "k": "key",
        "l": "5 3 2 4 1"
       }
      ],
      "Order the columns",
      "A comes first in the alphabet, so its column is read first."
     ],
     [
      [
       {
        "f": "g",
        "t": "c",
        "k": "lock",
        "l": "EOD ASR"
       }
      ],
      "Read the columns",
      "The text leaves in columns. Neighbours are now far apart."
     ],
     [
      [
       {
        "f": "c",
        "t": "a",
        "k": "open",
        "l": "pairs"
       },
       {
        "f": "a"
       }
      ],
      "The attack",
      "Put two columns side by side. Common pairs mean they belong together. A second pass removes this clue."
     ]
    ]
   },
   "intro": "Take the letters of a sentence and rearrange them by rule. No letter changes, yet the text becomes unreadable. The scytale did this with a stick. Later armies did it with a grid and a keyword, and some used it as late as the Second World War. // Transposition also teaches a deeper idea: moving data around spreads its patterns, and that is half of what a modern cipher does.",
   "obj": [
    "Use rail fence and columnar ciphers",
    "Decrypt when the grid is not full",
    "Explain what double transposition adds"
   ],
   "code": {
    "h": "Columnar transposition with the key ZEBRA",
    "t": "key     Z E B R A\norder   5 3 2 4 1\n        W E A R E\n        D I S C O\n        V E R E D\nread columns 1 to 5:  EOD ASR EIE RCE WDV\nciphertext:           EODASREIERCEWDV"
   },
   "demo": {
    "h": "Encrypt with a grid",
    "s": [
     "Pick a five-letter keyword with no repeats",
     "Write a 25-letter message in rows under it",
     "Number the columns in alphabetical order",
     "Copy out the columns in that order",
     "Swap papers with a partner who knows the keyword and rebuild the grid"
    ]
   },
   "apps": [
    "Interleaving on CDs and radio links spreads errors out so they can be repaired",
    "The ShiftRows and MixColumns steps of AES move and blend bytes",
    "Card shuffles are transpositions studied with the same mathematics"
   ],
   "summary": "Transposition hides meaning by moving letters. One pass is weak, two are much stronger, and the idea survives in modern ciphers as diffusion.",
   "take": [
    "The keyword sets the order of the columns",
    "Letter counts do not change",
    "Substitution and transposition together are stronger than either"
   ],
   "reading": [
    "Between Silk and Cyanide by Leo Marks",
    "Cryptanalysis by Helen Fouché Gaines",
    "George Lasry and others, Solving the Double Transposition Challenge, Cryptologia, 2014"
   ],
   "words": 751,
   "mins": 10
  },
  {
   "n": 13,
   "title": "One-Time Pad",
   "desc": "Random keys and perfect secrecy: the only cipher proven unbreakable.",
   "keys": "perfect secrecy, Vernam, Shannon, Venona, random key",
   "lab": "xor",
   "related": [
    7,
    15,
    19
   ],
   "sections": [
    {
     "h": "The rules",
     "t": "The key must be truly random, at least as long as the message, kept secret, and used once. Add each key letter to the message letter modulo 26, or XOR the bits. Break any one rule and the proof no longer applies."
    },
    {
     "h": "Why it cannot be broken",
     "t": "Suppose you intercept `XQF`. With one key it reads YES. With another it reads *NOT*. For every three-letter word there is a key that produces it, and all keys are equally likely. The ciphertext gives you no reason to prefer any of them. Shannon called this **perfect secrecy**: seeing the ciphertext leaves your knowledge exactly as it was, apart from the length."
    },
    {
     "h": "Why it is rare",
     "t": "To send a gigabyte you must first share a gigabyte of secret random key. If you have a safe way to do that, you could often have sent the message that way. Reuse is tempting and disastrous. XOR two ciphertexts made with the same pad and the key cancels, which leaves the two messages mixed together. Soviet offices reused some pages in the 1940s, and the American **Venona** project read parts of thousands of messages."
    }
   ],
   "history": [
    {
     "y": "1882",
     "t": "Frank Miller describes a one-time system for telegraph bankers."
    },
    {
     "y": "1917",
     "t": "Gilbert Vernam designs a teleprinter cipher using a key tape."
    },
    {
     "y": "1943",
     "t": "The Venona project begins, later exploiting reused Soviet pads."
    },
    {
     "y": "1945",
     "t": "Shannon proves perfect secrecy in a classified report, published in 1949."
    }
   ],
   "terms": [
    {
     "t": "One-time pad",
     "d": "A cipher that combines a message with a random key of equal length, used once."
    },
    {
     "t": "Perfect secrecy",
     "d": "The ciphertext reveals nothing about the message except its length."
    },
    {
     "t": "Key reuse",
     "d": "Using the same key material for more than one message."
    },
    {
     "t": "Stream cipher",
     "d": "A cipher that generates a long key stream from a short key."
    }
   ],
   "check": [
    {
     "q": "Does a faster computer help against a one-time pad?",
     "a": "No. Every message of that length is equally possible, so there is no way to recognise the right one."
    },
    {
     "q": "What does the ciphertext still reveal?",
     "a": "The length of the message, and the fact that one was sent."
    }
   ],
   "quiz": [
    {
     "q": "Which rule is NOT needed for a one-time pad?",
     "a": "The algorithm must be secret",
     "w": [
      "The key must be random",
      "The key must be used once",
      "The key must match the message length"
     ],
     "why": "The method is public. Only the key is secret."
    },
    {
     "q": "What cancels when two ciphertexts from the same pad are XORed?",
     "a": "The key",
     "w": [
      "The first message",
      "The second message",
      "Everything"
     ],
     "why": "The two copies of K remove each other."
    },
    {
     "q": "Who proved the pad gives perfect secrecy?",
     "a": "Claude Shannon",
     "w": [
      "Gilbert Vernam",
      "Alan Turing",
      "Auguste Kerckhoffs"
     ],
     "why": "The proof appeared publicly in 1949."
    },
    {
     "q": "Why is the pad inconvenient?",
     "a": "The key is as large as the data",
     "w": [
      "The sums are too slow for a computer to do",
      "It works only on letters",
      "It is slow to calculate"
     ],
     "why": "Sharing that much key safely is the hard part."
    },
    {
     "q": "What did Venona exploit?",
     "a": "Reused pad pages",
     "w": [
      "A weak algorithm",
      "Stolen computers",
      "Short messages"
     ],
     "why": "Duplicate pages broke the once-only rule."
    }
   ],
   "practice": [
    {
     "q": "Encrypt CAB with the key 3, 25, 10.",
     "a": "C(2)+3 = F, A(0)+25 = Z, B(1)+10 = L. The result is FZL."
    },
    {
     "q": "A company calls its product an unbreakable one-time pad with a 256-bit key for any file size. What is wrong?",
     "a": "The key is shorter than a large file, so it must be stretched or repeated. It is a stream cipher at best, and the proof does not apply."
    }
   ],
   "scene": {
    "n": [
     [
      "r",
      "dice",
      0.4,
      0,
      "Randomness",
      "Dice, noise or another physical source."
     ],
     [
      "a",
      "person",
      3.4,
      1.7,
      "Sender",
      "Holds one copy of the pad."
     ],
     [
      "b",
      "woman",
      9.8,
      1.7,
      "Receiver",
      "Holds the only other copy."
     ],
     [
      "e",
      "spy",
      6.6,
      3.5,
      "Eavesdropper",
      "Sees XQF. Every three-letter word is possible."
     ],
     [
      "p",
      "book",
      6.6,
      0,
      "Pad pages",
      "Two identical copies, each page used once."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "r",
        "t": "p",
        "k": "open",
        "l": "17 4 22"
       }
      ],
      "Make the pad",
      "Random numbers are printed in two copies only."
     ],
     [
      [
       {
        "f": "p",
        "t": "a",
        "k": "key",
        "l": "page 1"
       },
       {
        "f": "p",
        "t": "b",
        "k": "key",
        "l": "page 1"
       }
      ],
      "Share it first",
      "Both sides receive the pad ahead of time by a safe route. This is the expensive part."
     ],
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "lock",
        "l": "XQF"
       }
      ],
      "Send and destroy",
      "The sender adds page 1 to the message, then burns the page."
     ],
     [
      [
       {
        "f": "a",
        "t": "e",
        "k": "lock",
        "l": "XQF"
       },
       {
        "f": "e"
       }
      ],
      "Nothing to work with",
      "YES, NOT and MAP all fit some key, and all keys are equally likely."
     ],
     [
      [
       {
        "f": "a",
        "t": "e",
        "k": "bad",
        "l": "page 1 again"
       }
      ],
      "The fatal shortcut",
      "Use page 1 twice and the key cancels. The two messages can then be pulled apart."
     ]
    ]
   },
   "intro": "There is a cipher that nobody will ever break, however fast computers become. It was in use a century ago and needs only paper. You are not using it to read this page, and the reason why tells you a great deal about security in practice. // The **one-time pad** adds a random key, as long as the message, and never uses that key again.",
   "obj": [
    "State the rules of a one-time pad",
    "Explain perfect secrecy",
    "Show what goes wrong when a pad is reused"
   ],
   "code": {
    "h": "What happens when a pad is used twice",
    "t": "C1 = M1 XOR K\nC2 = M2 XOR K\nC1 XOR C2 = M1 XOR K XOR M2 XOR K\n          = M1 XOR M2        <- the key has vanished"
   },
   "demo": {
    "h": "Encrypt with dice",
    "s": [
     "Roll a red and a blue die and compute (red − 1) × 6 + blue − 1, rerolling anything above 25",
     "Write one key number above each letter of a short message",
     "Add them modulo 26",
     "Decrypt by subtracting",
     "Shred the key, then ask whether anyone could now recover the message"
    ]
   },
   "apps": [
    "Diplomatic hotlines have used one-time tape",
    "Numbers stations are widely believed to send pad-encrypted messages",
    "Stream ciphers imitate the pad by stretching a short key into a long stream"
   ],
   "summary": "A random, secret, single-use key as long as the message gives perfect secrecy. The cost of sharing such keys keeps the pad for special cases, while stream ciphers borrow its shape.",
   "take": [
    "Perfect secrecy exists and has a price",
    "Reusing a pad destroys it",
    "Doubt anyone who sells unbreakable encryption"
   ],
   "reading": [
    "Claude Shannon, Communication Theory of Secrecy Systems, 1949",
    "Steven Bellovin, Frank Miller: Inventor of the One-Time Pad, 2011",
    "NSA historical documents on Venona"
   ],
   "words": 872,
   "mins": 11
  },
  {
   "n": 14,
   "title": "Binary Mathematics",
   "desc": "Bits, bytes and binary operations: how computers write everything.",
   "keys": "bit, byte, hexadecimal, ASCII, base 2, unicode",
   "lab": "binary",
   "related": [
    15,
    16,
    28
   ],
   "sections": [
    {
     "h": "Counting with two digits",
     "t": "In decimal, each place is worth ten times the one to its right. In binary it is worth twice as much: 1, 2, 4, 8, 16, 32, 64, 128. So `01001101` is 64 + 8 + 4 + 1 = 77. Eight bits make a **byte**, which can hold 256 values, from 0 to 255."
    },
    {
     "h": "Hexadecimal, the short form",
     "t": "Long rows of bits are hard to read, so people group them in fours. Four bits have 16 values, written 0 to 9 and A to F. `0100 1101` is `4D`. A 256-bit hash becomes 64 hex digits, which is why fingerprints and keys look the way they do."
    },
    {
     "h": "From text to bits",
     "t": "A standard table gives each character a number. In ASCII, A is 65 and a is 97, a difference of 32, which is a single bit. UTF-8 extends this to every script. The Odia letter ଓ takes three bytes. **Bitwise** operations then act on each position: AND keeps a 1 only where both have it, OR where either has it, NOT flips every bit, and a shift moves the row sideways, doubling or halving the number."
    }
   ],
   "history": [
    {
     "y": "1703",
     "t": "Leibniz publishes an account of binary arithmetic."
    },
    {
     "y": "1854",
     "t": "George Boole turns logic into algebra with true and false values."
    },
    {
     "y": "1937",
     "t": "Shannon shows that switching circuits can carry out Boolean algebra."
    },
    {
     "y": "1963",
     "t": "ASCII is published as a standard code for characters."
    }
   ],
   "terms": [
    {
     "t": "Bit",
     "d": "A single binary digit, 0 or 1."
    },
    {
     "t": "Byte",
     "d": "Eight bits, able to hold 256 different values."
    },
    {
     "t": "Hexadecimal",
     "d": "Base 16, written with 0 to 9 and A to F."
    },
    {
     "t": "Bitwise operation",
     "d": "A logical operation applied to each pair of matching bits."
    }
   ],
   "check": [
    {
     "q": "Why is hex preferred to decimal for keys?",
     "a": "Each hex digit is exactly four bits, so the pattern of bits can be read off directly."
    },
    {
     "q": "How many values fit in 128 bits?",
     "a": "2 to the power 128, about 3.4 × 10³⁸."
    }
   ],
   "quiz": [
    {
     "q": "What is 1010 in decimal?",
     "a": "10",
     "w": [
      "5",
      "12",
      "1010"
     ],
     "why": "8 + 2 = 10."
    },
    {
     "q": "What is the largest number in one byte?",
     "a": "255",
     "w": [
      "256",
      "128",
      "512"
     ],
     "why": "All eight bits on add up to 255."
    },
    {
     "q": "Which hex pair equals 1111 0000?",
     "a": "F0",
     "w": [
      "0F",
      "FF",
      "15"
     ],
     "why": "1111 is F and 0000 is 0."
    },
    {
     "q": "1100 AND 1010 gives",
     "a": "1000",
     "w": [
      "1110",
      "0110",
      "0101"
     ],
     "why": "Only the first position has 1 in both."
    },
    {
     "q": "Shifting 00000110 left by one gives",
     "a": "12",
     "w": [
      "3",
      "6",
      "7"
     ],
     "why": "The number 6 doubles to 12."
    }
   ],
   "practice": [
    {
     "q": "Convert 200 to binary and hex.",
     "a": "128 + 64 + 8 = 11001000, which is C8."
    },
    {
     "q": "How many bytes does the word KEY take in ASCII, and what are they in hex?",
     "a": "Three bytes: 4B 45 59."
    }
   ],
   "scene": {
    "n": [
     [
      "k",
      "laptop",
      0.4,
      0,
      "Key press",
      "You type M."
     ],
     [
      "t",
      "list",
      3.6,
      1.7,
      "Character table",
      "Gives M the number 77."
     ],
     [
      "b",
      "chip",
      6.8,
      0,
      "Eight switches",
      "0100 1101."
     ],
     [
      "h",
      "doc",
      6.8,
      3.2,
      "Hex",
      "The same bits in short form: 4D."
     ],
     [
      "c",
      "gear",
      10,
      1.7,
      "Cipher",
      "Works on bits, never on letters."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "k",
        "t": "t",
        "k": "open",
        "l": "M"
       }
      ],
      "Look it up",
      "Every character has an agreed number. M is 77."
     ],
     [
      [
       {
        "f": "t",
        "t": "b",
        "k": "open",
        "l": "77"
       }
      ],
      "Set the switches",
      "64, 8, 4 and 1 are on. The rest are off."
     ],
     [
      [
       {
        "f": "b",
        "t": "h",
        "k": "open",
        "l": "4D"
       }
      ],
      "Write it short",
      "0100 is 4 and 1101 is D."
     ],
     [
      [
       {
        "f": "b",
        "t": "c",
        "k": "open",
        "l": "01001101"
       }
      ],
      "Ready for a cipher",
      "A photo, a song and a letter all arrive here in the same form."
     ]
    ]
   },
   "intro": "A computer stores a love letter, a song and a bank balance in the same way, as a long row of switches that are on or off. Each switch is a **bit**. Ciphers do not work on letters or pictures. They work on these bits. // Once you can read binary, the insides of AES and SHA-256 stop looking like magic.",
   "obj": [
    "Convert between decimal, binary and hexadecimal",
    "Explain how text becomes bytes",
    "Use AND, OR, NOT and shifts"
   ],
   "code": {
    "h": "The letter M four ways",
    "t": "character     M\ndecimal       77\nbinary        0100 1101      64 + 8 + 4 + 1\nhexadecimal   4D             4 x 16 + 13\nlower case m  0110 1101      only the 32 bit has changed"
   },
   "demo": {
    "h": "Read your name in bits",
    "s": [
     "Open the binary lab and type your first initial in capitals",
     "Copy its eight bits onto paper",
     "Mark which places are on and add their values",
     "Change the bit worth 32 and find the character you made",
     "Convert the byte to hex by splitting it into two groups of four"
    ]
   },
   "apps": [
    "Colour codes such as #1F35A5 are three bytes in hex",
    "Network addresses and subnet masks use the AND operation",
    "File permissions on Linux are stored as groups of three bits"
   ],
   "summary": "Everything a computer protects is a row of bits. Binary place values, hex shorthand and a few bitwise operations are the working language of cryptography.",
   "take": [
    "Each place in binary doubles",
    "One hex digit is four bits",
    "Text is numbers under an agreed table"
   ],
   "reading": [
    "Code by Charles Petzold",
    "The Unicode Standard, chapter 2",
    "Leibniz, Explication de l'arithmétique binaire, 1703"
   ],
   "words": 690,
   "mins": 9
  },
  {
   "n": 15,
   "title": "XOR Encryption",
   "desc": "Exclusive OR and bitwise operations: the reversible switch inside most ciphers.",
   "keys": "XOR, exclusive or, bitwise, stream cipher, keystream",
   "lab": "xor",
   "related": [
    13,
    14,
    23
   ],
   "sections": [
    {
     "h": "Four rules",
     "t": "0 XOR 0 = 0. 0 XOR 1 = 1. 1 XOR 0 = 1. 1 XOR 1 = 0. Another way to see it: a key bit of 1 flips the message bit and a key bit of 0 leaves it alone. Flip twice and nothing has changed, so `(M XOR K) XOR K = M`. One operation encrypts and decrypts."
    },
    {
     "h": "Why XOR and not AND or OR",
     "t": "With AND, a key bit of 0 always gives 0, so the message bit is lost for good. OR loses it when the key bit is 1. XOR never loses information. It is also balanced: if the key bit is random, the output is 0 or 1 with equal chance whatever the message bit was. That balance is the heart of the one-time pad."
    },
    {
     "h": "Where people go wrong",
     "t": "A short key repeated over a long file is just a Vigenère cipher on bits. Worse, any place where the file contains zero bytes prints the key itself. Safe systems produce a **keystream** as long as the data from a strong cipher such as AES-CTR or ChaCha20, and never use the same keystream twice."
    }
   ],
   "history": [
    {
     "y": "1917",
     "t": "Vernam's teleprinter cipher combines message and key tapes with an XOR circuit."
    },
    {
     "y": "1987",
     "t": "Ron Rivest designs RC4, a fast stream cipher that later proves weak."
    },
    {
     "y": "2008",
     "t": "Daniel Bernstein publishes ChaCha, now used across the web."
    }
   ],
   "terms": [
    {
     "t": "XOR",
     "d": "An operation that gives 1 when two bits differ and 0 when they match."
    },
    {
     "t": "Keystream",
     "d": "A long stream of pseudo-random bits combined with a message."
    },
    {
     "t": "Parity",
     "d": "A check value made by XORing data together."
    },
    {
     "t": "Self-inverse",
     "d": "An operation that undoes itself when repeated."
    }
   ],
   "check": [
    {
     "q": "What do you learn if you know both M and C for one position?",
     "a": "The key at that position, because M XOR C = K."
    },
    {
     "q": "Is XOR itself secure or insecure?",
     "a": "Neither. Its safety depends entirely on the key being unpredictable and used once."
    }
   ],
   "quiz": [
    {
     "q": "What is 1101 XOR 1011?",
     "a": "0110",
     "w": [
      "1001",
      "1111",
      "1000"
     ],
     "why": "The bits differ only in the middle two places."
    },
    {
     "q": "Why can AND not be used to encrypt?",
     "a": "It destroys message bits where the key is 0",
     "w": [
      "It gives a different answer each time it is run",
      "It needs two keys",
      "It works only on bytes"
     ],
     "why": "You could not recover those bits afterwards."
    },
    {
     "q": "Any value XORed with itself gives",
     "a": "0",
     "w": [
      "1",
      "the same value",
      "255"
     ],
     "why": "All the bits match, so all the results are 0."
    },
    {
     "q": "A file contains many zero bytes and is XORed with a short repeating key. What appears in the ciphertext?",
     "a": "The key",
     "w": [
      "Only zeros",
      "Random noise",
      "The filename"
     ],
     "why": "Zero XOR key equals key."
    },
    {
     "q": "How does a stream cipher avoid a short repeating key?",
     "a": "It stretches a short key into a long unpredictable stream",
     "w": [
      "It reads the key backwards after each time through the file",
      "It skips zero bytes",
      "It hides the algorithm"
     ],
     "why": "The stream does not repeat in practice."
    }
   ],
   "practice": [
    {
     "q": "Compute 0x5A XOR 0xFF.",
     "a": "0xA5. XOR with all ones flips every bit."
    },
    {
     "q": "RAID stores A, B and P = A XOR B. The disk holding A fails. How do you recover it?",
     "a": "Compute B XOR P, which equals B XOR A XOR B = A."
    }
   ],
   "scene": {
    "n": [
     [
      "m",
      "letter",
      0.4,
      0,
      "01001000",
      "The letter H."
     ],
     [
      "k",
      "key",
      0.4,
      2.8,
      "00110101",
      "The key byte."
     ],
     [
      "x",
      "gear",
      4.6,
      1.4,
      "XOR",
      "Flips the message bit wherever the key has a 1."
     ],
     [
      "c",
      "lock",
      7.6,
      0,
      "01111101",
      "The sealed byte, 125."
     ],
     [
      "o",
      "open",
      9.8,
      2.8,
      "01001000",
      "H again."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "m",
        "t": "x",
        "k": "open",
        "l": "0100 1000"
       },
       {
        "f": "k",
        "t": "x",
        "k": "key",
        "l": "0011 0101"
       }
      ],
      "Line up the bits",
      "Compare the message and the key, position by position."
     ],
     [
      [
       {
        "f": "x",
        "t": "c",
        "k": "lock",
        "l": "0111 1101"
       }
      ],
      "Flip where the key is 1",
      "Four key bits are 1, so four message bits flip."
     ],
     [
      [
       {
        "f": "k",
        "t": "x",
        "k": "key",
        "l": "same key"
       },
       {
        "f": "c",
        "t": "x",
        "k": "lock",
        "l": "0111 1101"
       }
      ],
      "Run it again",
      "The same key flips the same four bits back."
     ],
     [
      [
       {
        "f": "x",
        "t": "o",
        "k": "open",
        "l": "0100 1000"
       }
      ],
      "Home again",
      "One operation did both jobs. That is why it sits inside so many ciphers."
     ]
    ]
   },
   "intro": "One tiny operation appears in almost every modern cipher. It compares two bits and answers *are they different?* If yes, 1. If no, 0. // Exclusive OR, or **XOR**, earns its place with a lovely property: do it twice with the same key and you are back where you started.",
   "obj": [
    "Compute XOR on bytes",
    "Explain why it reverses itself",
    "Recognise repeating-key XOR as weak"
   ],
   "code": {
    "h": "XOR in JavaScript",
    "t": "const m = 0b01001000;      // 72, the letter H\nconst k = 0b00110101;      // 53, the key\nconst c = m ^ k;           // 0b01111101 = 125\nconst back = c ^ k;        // 72 again\nconsole.log(String.fromCharCode(back));   // \"H\""
   },
   "demo": {
    "h": "Flip and flip back",
    "s": [
     "Open the XOR lab and enter your initial",
     "Set the whole key to zero and see that nothing changes",
     "Turn on one key bit and watch which output bit moves",
     "Set all eight key bits and note that every bit flips",
     "Check that the opened row always matches the message"
    ]
   },
   "apps": [
    "ChaCha20 and AES-CTR XOR a keystream with web traffic",
    "RAID 5 disks use XOR parity to rebuild a failed drive",
    "AES mixes in its round key with XOR"
   ],
   "summary": "XOR flips bits under the control of a key and reverses itself perfectly. With an unpredictable, never-reused keystream it is safe. With a short repeated key it is not.",
   "take": [
    "A 1 in the key means flip",
    "Doing it twice restores the message",
    "Safety comes from the keystream"
   ],
   "reading": [
    "Serious Cryptography by Jean-Philippe Aumasson, chapter 5",
    "RFC 8439, ChaCha20 and Poly1305",
    "Vernam, Cipher Printing Telegraph Systems, 1926"
   ],
   "words": 781,
   "mins": 10
  },
  {
   "n": 16,
   "title": "Modular Arithmetic",
   "desc": "Remainders and clock maths: the number system that keys live in.",
   "keys": "modulo, remainder, clock arithmetic, inverse, exponentiation",
   "lab": "dh",
   "related": [
    17,
    18,
    26
   ],
   "sections": [
    {
     "h": "Remainders",
     "t": "`a mod n` is what is left when a is divided by n. 17 mod 5 = 2, because 17 = 3 × 5 + 2. Two numbers with the same remainder are **congruent**, written 17 ≡ 2 (mod 5). You can reduce at any stage of adding or multiplying without changing the final answer, which keeps numbers small."
    },
    {
     "h": "Dividing on a clock",
     "t": "There are no fractions here. To divide by 3 you multiply by its **inverse**, the number that gives 1. Modulo 7 the inverse of 3 is 5, since 3 × 5 = 15 ≡ 1. An inverse exists only when the number shares no factor with the modulus. Modulo 26, 2 has none, because every multiple of 2 is even."
    },
    {
     "h": "Fast powers, slow logs",
     "t": "To find 3¹³ mod 17, square repeatedly: 3² = 9, 3⁴ = 81 ≡ 13, 3⁸ ≡ 169 ≡ 16. Then 13 = 8 + 4 + 1, so multiply 16 × 13 × 3 = 624 ≡ 12. Computers do this for 2,048-bit numbers in milliseconds. Going back, finding the 13 from the 12, is the **discrete logarithm problem**, and no fast method is known for large primes on ordinary computers."
    }
   ],
   "history": [
    {
     "y": "c. 3rd to 5th century",
     "t": "Sunzi Suanjing poses the remainder puzzle behind the Chinese remainder theorem."
    },
    {
     "y": "1640",
     "t": "Fermat states his little theorem about powers modulo a prime."
    },
    {
     "y": "1801",
     "t": "Gauss sets out congruences in Disquisitiones Arithmeticae."
    }
   ],
   "terms": [
    {
     "t": "Modulus",
     "d": "The number at which counting wraps back to zero."
    },
    {
     "t": "Congruent",
     "d": "Having the same remainder for a given modulus."
    },
    {
     "t": "Modular inverse",
     "d": "The number that multiplies with a given number to leave 1."
    },
    {
     "t": "Discrete logarithm",
     "d": "The exponent that turns one number into another in modular arithmetic."
    }
   ],
   "check": [
    {
     "q": "Why does 4 have no inverse modulo 10?",
     "a": "It shares the factor 2 with 10, so its multiples are always even and never leave 1."
    },
    {
     "q": "Why reduce after each multiplication?",
     "a": "The numbers stay below the square of the modulus. Otherwise the powers would have more digits than memory could hold."
    }
   ],
   "quiz": [
    {
     "q": "What is 29 mod 6?",
     "a": "5",
     "w": [
      "4",
      "3",
      "6"
     ],
     "why": "29 = 4 × 6 + 5."
    },
    {
     "q": "What is the inverse of 3 modulo 10?",
     "a": "7",
     "w": [
      "3",
      "5",
      "9"
     ],
     "why": "3 × 7 = 21, which leaves 1."
    },
    {
     "q": "It is 9 o'clock. What will a 12-hour clock show after 50 hours?",
     "a": "11",
     "w": [
      "9",
      "1",
      "7"
     ],
     "why": "50 mod 12 = 2, and 9 + 2 = 11."
    },
    {
     "q": "Which task is hard for large primes on ordinary computers?",
     "a": "Finding the exponent from the result",
     "w": [
      "Raising to a power",
      "Multiplying two values and reducing them",
      "Finding a remainder"
     ],
     "why": "That is the discrete logarithm problem."
    },
    {
     "q": "A number has an inverse modulo n when it",
     "a": "shares no factor with n except 1",
     "w": [
      "is smaller than n",
      "leaves no remainder when divided by n",
      "is prime"
     ],
     "why": "The condition is being coprime with n."
    }
   ],
   "practice": [
    {
     "q": "Compute 7⁴ mod 10.",
     "a": "49 ≡ 9, and 9² = 81 ≡ 1. The answer is 1."
    },
    {
     "q": "Use that result to find the last digit of 7¹⁰⁰.",
     "a": "100 = 4 × 25, so 7¹⁰⁰ ≡ 1²⁵ = 1. The last digit is 1."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "person",
      0.4,
      1.4,
      "Start: 5",
      "A public base number."
     ],
     [
      "c",
      "clock",
      5,
      0,
      "Clock of 23",
      "Every result wraps to stay under 23."
     ],
     [
      "r",
      "doc",
      9.6,
      1.4,
      "Result: 8",
      "Easy to compute, safe to publish."
     ],
     [
      "e",
      "spy",
      5,
      3.4,
      "Reverse?",
      "Must find the exponent from 8."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "c",
        "k": "open",
        "l": "5 x 5 = 2"
       }
      ],
      "Multiply and wrap",
      "25 passes 23 and wraps to 2."
     ],
     [
      [
       {
        "f": "s",
        "t": "c",
        "k": "open",
        "l": "power 6"
       },
       {
        "f": "c",
        "t": "r",
        "k": "open",
        "l": "8"
       }
      ],
      "Go round many times",
      "Squaring reaches 5⁶ in a few steps. The answer is 8."
     ],
     [
      [
       {
        "f": "r",
        "t": "e",
        "k": "open",
        "l": "8"
       }
      ],
      "Try to go back",
      "8 says nothing about how many turns were made."
     ],
     [
      [
       {
        "f": "e",
        "t": "c",
        "k": "bad",
        "l": "1? 2? 3?"
       }
      ],
      "Guessing is all that is left",
      "With 23 it takes seconds. With a 600-digit prime nobody knows a workable way on ordinary computers."
     ]
    ]
   },
   "intro": "If it is 10 o'clock and you wait 5 hours, the clock reads 3, not 15. You have just done arithmetic modulo 12. Numbers run up to a limit, then wrap round to the start. // This looks like a curiosity. It turns out that some sums are easy to do on a clock and nearly impossible to undo, and public-key cryptography is built on that gap.",
   "obj": [
    "Reduce numbers modulo n",
    "Find modular inverses for small numbers",
    "Compute large powers by repeated squaring"
   ],
   "code": {
    "h": "Repeated squaring",
    "t": "function power(base, exp, mod) {      // use BigInt values\n  let result = 1n;\n  base %= mod;\n  while (exp > 0n) {\n    if (exp & 1n) result = result * base % mod;\n    base = base * base % mod;\n    exp >>= 1n;\n  }\n  return result;\n}\npower(3n, 13n, 17n)   // 12n"
   },
   "demo": {
    "h": "Feel the one-way street",
    "s": [
     "Work out 5⁶ mod 23 by hand using squares: 5² = 2, 5⁴ = 4, so 5⁶ = 8",
     "Now try to find x where 5ˣ mod 23 = 19 without a calculator",
     "Count how many powers you had to try",
     "Open the lab, pick a bigger prime and compare the number of guesses",
     "Imagine a prime with 600 digits"
    ]
   },
   "apps": [
    "ISBN and bank card check digits catch typing errors with modular sums",
    "Hash tables place data using a remainder",
    "RSA and Diffie-Hellman run entirely on modular powers"
   ],
   "summary": "Modular arithmetic wraps numbers round a limit. Powers are quick to compute and hard to reverse, and that imbalance supports key exchange and digital signatures.",
   "take": [
    "Only the remainder matters",
    "Division means multiplying by an inverse",
    "Easy one way and hard the other is the basis of public keys"
   ],
   "reading": [
    "A Friendly Introduction to Number Theory by Joseph Silverman",
    "Gauss, Disquisitiones Arithmeticae",
    "Khan Academy, Modular arithmetic unit"
   ],
   "words": 818,
   "mins": 10
  },
  {
   "n": 17,
   "title": "Prime Numbers",
   "desc": "The atoms of arithmetic, and why multiplying two of them makes a lock.",
   "keys": "prime, factorization, sieve, Miller-Rabin, RSA modulus",
   "lab": "rsa",
   "related": [
    18,
    26,
    76
   ],
   "sections": [
    {
     "h": "Finding primes",
     "t": "The **sieve of Eratosthenes** lists numbers and crosses out multiples of 2, then 3, then 5. What remains is prime. To test one number you need only try divisors up to its square root: if 97 had a factor above 9.8, its partner would be below it. Primes never run out. Euclid proved that more than 2,000 years ago."
    },
    {
     "h": "Finding huge primes",
     "t": "A cryptographic prime has about 300 digits, so trial division is hopeless. Software picks a random odd number and runs the **Miller-Rabin** test, which either proves the number composite or says it is probably prime. Forty rounds with random choices push the chance of error below 1 in 2⁸⁰. Near 1,024 bits roughly one odd number in 355 is prime, so a search ends quickly."
    },
    {
     "h": "Factoring is the hard direction",
     "t": "61 × 53 = 3,233 is easy. Recovering 61 and 53 from 3,233 takes some trial. The best public result for a hard number of this kind is RSA-250, with 250 digits or 829 bits, factored in 2020 using about 2,700 core-years. RSA keys of 2,048 bits have 617 digits, and the effort climbs steeply with size."
    }
   ],
   "history": [
    {
     "y": "c. 300 BCE",
     "t": "Euclid proves there are infinitely many primes."
    },
    {
     "y": "c. 240 BCE",
     "t": "Eratosthenes describes his sieve."
    },
    {
     "y": "1976",
     "t": "Gary Miller's work leads to the Miller-Rabin primality test, completed by Michael Rabin in 1980."
    },
    {
     "y": "2020",
     "t": "An international team factors RSA-250, a number with 250 digits."
    }
   ],
   "terms": [
    {
     "t": "Prime",
     "d": "A whole number above 1 with no divisors except 1 and itself."
    },
    {
     "t": "Composite",
     "d": "A whole number above 1 that is not prime."
    },
    {
     "t": "Factorization",
     "d": "Writing a number as a product of primes."
    },
    {
     "t": "Primality test",
     "d": "A method that decides whether a number is prime without factoring it."
    }
   ],
   "check": [
    {
     "q": "Why stop trial division at the square root?",
     "a": "Factors come in pairs. If neither is at or below the square root, their product would be larger than the number."
    },
    {
     "q": "Can we know a number is composite without knowing its factors?",
     "a": "Yes. Miller-Rabin shows that a property of primes fails, which proves it composite and reveals no factor."
    }
   ],
   "quiz": [
    {
     "q": "Which of these is prime?",
     "a": "97",
     "w": [
      "91",
      "87",
      "51"
     ],
     "why": "91 = 7 × 13, 87 = 3 × 29 and 51 = 3 × 17."
    },
    {
     "q": "To test 143 by trial division, how far must you go?",
     "a": "Up to 11",
     "w": [
      "Up to 143",
      "Up to 71",
      "Up to 7"
     ],
     "why": "The square root of 143 is just below 12, and 11 divides it."
    },
    {
     "q": "What is the prime factorization of 84?",
     "a": "2 × 2 × 3 × 7",
     "w": [
      "4 × 21",
      "2 × 42",
      "3 × 28"
     ],
     "why": "Every factor must itself be prime."
    },
    {
     "q": "What does Miller-Rabin give for a large prime?",
     "a": "A very strong probability that it is prime",
     "w": [
      "Its two factors",
      "A list of every number that divides it",
      "A guaranteed proof"
     ],
     "why": "It can prove compositeness but only suggests primality."
    },
    {
     "q": "Why does RSA use primes of about 300 digits?",
     "a": "Multiplying is easy but factoring the product is not",
     "w": [
      "Small primes do not exist",
      "Smaller primes have all been published and may not be reused",
      "Computers cannot store small numbers"
     ],
     "why": "The gap between the two directions is the lock."
    }
   ],
   "practice": [
    {
     "q": "Factor 1,001.",
     "a": "7 × 11 × 13."
    },
    {
     "q": "Show that 101 is prime.",
     "a": "Its square root is about 10.05. None of 2, 3, 5 or 7 divides 101, so it is prime."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "dice",
      0.4,
      0,
      "Prime 61",
      "Chosen at random, tested, kept secret."
     ],
     [
      "q",
      "dice",
      0.4,
      3,
      "Prime 53",
      "A second secret prime."
     ],
     [
      "m",
      "gear",
      4.4,
      1.5,
      "Multiply",
      "One quick step."
     ],
     [
      "n",
      "doc",
      7.4,
      0,
      "3,233",
      "Safe to publish."
     ],
     [
      "a",
      "spy",
      9.8,
      3,
      "Attacker",
      "Wants 61 and 53 back."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "m",
        "k": "open",
        "l": "61"
       },
       {
        "f": "q",
        "t": "m",
        "k": "open",
        "l": "53"
       }
      ],
      "Pick two primes",
      "They stay secret."
     ],
     [
      [
       {
        "f": "m",
        "t": "n",
        "k": "open",
        "l": "3233"
       }
      ],
      "Multiply",
      "A computer does this in a microsecond, even for 300-digit primes."
     ],
     [
      [
       {
        "f": "n",
        "t": "a",
        "k": "open",
        "l": "3233"
       }
      ],
      "Publish the product",
      "The attacker has the number, and in principle that is all they need."
     ],
     [
      [
       {
        "f": "a",
        "t": "n",
        "k": "bad",
        "l": "2? 3? 5?..."
       }
      ],
      "Pull it apart",
      "A few dozen divisions for 3,233. For 617 digits no known method finishes on ordinary computers."
     ]
    ]
   },
   "intro": "Seven people cannot be split into equal teams. Neither can 11 or 13. Numbers with no divisors except 1 and themselves are **primes**, and every other whole number above 1 is built by multiplying them, in only one way. // Multiplying two large primes takes a computer a microsecond. Finding them again from the answer has defeated everyone who has tried at the sizes used today.",
   "obj": [
    "Test small numbers for primality",
    "Factor by trial division",
    "Explain why factoring protects RSA"
   ],
   "code": {
    "h": "Trial division",
    "t": "function factor(n) {\n  const f = [];\n  for (let d = 2; d * d <= n; d++)\n    while (n % d === 0) { f.push(d); n /= d; }\n  if (n > 1) f.push(n);\n  return f;\n}\nfactor(3233)     // [53, 61]\nfactor(360)      // [2, 2, 2, 3, 3, 5]"
   },
   "demo": {
    "h": "Race multiplication against factoring",
    "s": [
     "Ask a friend to choose two primes between 50 and 150 and multiply them on a calculator",
     "Time how long that takes",
     "Now find the two primes from the answer, using trial division",
     "Compare the times",
     "Repeat with primes near 1,000 and see how the gap grows"
    ]
   },
   "apps": [
    "RSA public keys contain the product of two secret primes",
    "Diffie-Hellman uses a large public prime as its modulus",
    "Hash tables often use a prime number of slots to spread data evenly"
   ],
   "summary": "Primes build all whole numbers, and large ones are easy to find and multiply. Splitting their product is hard at today's key sizes, which gives RSA its strength.",
   "take": [
    "Test divisors only up to the square root",
    "Finding primes is easy and factoring is hard",
    "The difficulty is observed, not proven"
   ],
   "reading": [
    "Prime Obsession by John Derbyshire",
    "The Music of the Primes by Marcus du Sautoy",
    "Boudot and others, Comparing the difficulty of factorization and discrete logarithm, 2020"
   ],
   "words": 835,
   "mins": 10
  },
  {
   "n": 18,
   "title": "Number Theory",
   "desc": "GCD, LCM and the Euclidean algorithm: a 2,300-year-old routine still running in your browser.",
   "keys": "gcd, lcm, Euclid, Bezout, totient, coprime",
   "lab": "rsa",
   "related": [
    16,
    17,
    26
   ],
   "sections": [
    {
     "h": "Euclid's algorithm",
     "t": "Replace the larger number with the remainder after dividing it by the smaller, and repeat until the remainder is 0. For 252 and 198: 252 mod 198 = 54, 198 mod 54 = 36, 54 mod 36 = 18, 36 mod 18 = 0. The GCD is 18. Each pair of steps at least halves the numbers, so even 600-digit values take only a few thousand steps."
    },
    {
     "h": "LCM and coprime numbers",
     "t": "The **least common multiple** is the smallest number both divide. The two are linked: GCD × LCM = a × b. Two numbers with GCD 1 are **coprime**. They need not be prime themselves: 8 and 15 are coprime. Euler's totient φ(n) counts how many numbers below n are coprime with it. For a product of two different primes, φ(pq) = (p − 1)(q − 1)."
    },
    {
     "h": "Running it backwards",
     "t": "Bézout's identity says there are whole numbers x and y with ax + by = GCD(a, b). The extended algorithm finds them by tracing the steps back. If the GCD of e and φ is 1, then ex + φy = 1, which means ex leaves remainder 1 when divided by φ. So x is the inverse of e. In RSA that is the private exponent."
    }
   ],
   "history": [
    {
     "y": "c. 300 BCE",
     "t": "Euclid's Elements, Book VII, describes the algorithm."
    },
    {
     "y": "499",
     "t": "Aryabhata describes the kuttaka, a method for equations of the same kind."
    },
    {
     "y": "1763",
     "t": "Euler publishes his generalisation of Fermat's little theorem."
    },
    {
     "y": "1977",
     "t": "Rivest, Shamir and Adleman use the extended algorithm to make private keys."
    }
   ],
   "terms": [
    {
     "t": "Greatest common divisor",
     "d": "The largest number that divides two numbers exactly."
    },
    {
     "t": "Coprime",
     "d": "Sharing no common factor except 1."
    },
    {
     "t": "Euler's totient",
     "d": "The count of numbers below n that are coprime with n."
    },
    {
     "t": "Extended Euclidean algorithm",
     "d": "Euclid's method carried back to find x and y in ax + by = gcd."
    }
   ],
   "check": [
    {
     "q": "How would you get the LCM of 12 and 18 from their GCD?",
     "a": "The GCD is 6, so the LCM is 12 × 18 ÷ 6 = 36."
    },
    {
     "q": "Why must e be coprime with φ(n) in RSA?",
     "a": "Otherwise e has no inverse and no private key exists."
    }
   ],
   "quiz": [
    {
     "q": "What is the GCD of 48 and 36?",
     "a": "12",
     "w": [
      "6",
      "4",
      "144"
     ],
     "why": "48 mod 36 = 12 and 36 mod 12 = 0."
    },
    {
     "q": "Which pair is coprime?",
     "a": "14 and 25",
     "w": [
      "12 and 18",
      "21 and 35",
      "10 and 4"
     ],
     "why": "14 = 2 × 7 and 25 = 5 × 5 share nothing."
    },
    {
     "q": "What is φ(15)?",
     "a": "8",
     "w": [
      "14",
      "15",
      "4"
     ],
     "why": "15 = 3 × 5, so φ = 2 × 4 = 8."
    },
    {
     "q": "When does Euclid's algorithm stop?",
     "a": "When the remainder is 0",
     "w": [
      "When the remainder is 1",
      "After ten steps",
      "When both numbers are prime"
     ],
     "why": "The last non-zero remainder is the GCD."
    },
    {
     "q": "In RSA, what does the extended algorithm produce?",
     "a": "The private exponent",
     "w": [
      "The two primes",
      "The ciphertext",
      "The public modulus"
     ],
     "why": "It finds the inverse of e modulo φ(n)."
    }
   ],
   "practice": [
    {
     "q": "Find the GCD of 1,071 and 462.",
     "a": "1071 mod 462 = 147, 462 mod 147 = 21, 147 mod 21 = 0. The GCD is 21."
    },
    {
     "q": "Two buses leave together and return every 12 and 20 minutes. When do they next leave together?",
     "a": "After the LCM of 12 and 20, which is 60 minutes."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "list",
      0.4,
      0,
      "252",
      "The larger number."
     ],
     [
      "b",
      "list",
      0.4,
      3,
      "198",
      "The smaller number."
     ],
     [
      "m",
      "gear",
      4.6,
      1.5,
      "Remainder",
      "Divide and keep what is left."
     ],
     [
      "g",
      "coin",
      7.6,
      0,
      "GCD 18",
      "The last remainder before 0."
     ],
     [
      "k",
      "key",
      9.8,
      3,
      "Inverse",
      "Found by retracing the steps."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "m",
        "k": "open",
        "l": "252"
       },
       {
        "f": "b",
        "t": "m",
        "k": "open",
        "l": "198"
       }
      ],
      "Divide",
      "252 mod 198 leaves 54. Drop the 252."
     ],
     [
      [
       {
        "f": "m",
        "t": "b",
        "k": "open",
        "l": "54"
       },
       {
        "f": "b",
        "t": "m",
        "k": "open",
        "l": "36"
       }
      ],
      "Repeat",
      "198 mod 54 leaves 36, then 54 mod 36 leaves 18."
     ],
     [
      [
       {
        "f": "m",
        "t": "g",
        "k": "open",
        "l": "18"
       }
      ],
      "Stop at zero",
      "36 mod 18 leaves 0, so 18 is the greatest common divisor."
     ],
     [
      [
       {
        "f": "g",
        "t": "m",
        "k": "open",
        "l": "trace back"
       },
       {
        "f": "m",
        "t": "k",
        "k": "key",
        "l": "x and y"
       }
      ],
      "Run it in reverse",
      "Following the steps back gives x and y. In RSA one of them is the private key."
     ]
    ]
   },
   "intro": "You have two ropes, 48 metres and 36 metres, and want to cut both into equal pieces with nothing left over. The longest possible piece is 12 metres, the **greatest common divisor**. // Euclid described a fast way to find it around 300 BCE. An extended form of the same routine produces the private half of every RSA key.",
   "obj": [
    "Find a GCD by Euclid's method",
    "Relate GCD and LCM",
    "Use the extended method to get an inverse"
   ],
   "code": {
    "h": "Extended Euclid",
    "t": "function egcd(a, b) {\n  if (b === 0) return [a, 1, 0];\n  const [g, x, y] = egcd(b, a % b);\n  return [g, y, x - Math.floor(a / b) * y];\n}\negcd(17, 3120)  // [1, -367, 2]\n// -367 mod 3120 = 2753, the inverse of 17"
   },
   "demo": {
    "h": "Tile a floor",
    "s": [
     "Draw a rectangle 21 squares by 15 squares",
     "Cut off the largest square you can: 15 by 15",
     "From the 6 by 15 strip left over, cut 6 by 6 squares",
     "Continue until nothing is left",
     "The side of the last square is the GCD: 3"
    ]
   },
   "apps": [
    "Fractions are simplified by dividing by the GCD",
    "Gear teeth counts are chosen coprime so wear is spread evenly",
    "Planners use the LCM to find when repeating schedules coincide"
   ],
   "summary": "Euclid's algorithm finds common divisors by repeated remainders. Its extended form gives modular inverses, which is how a public exponent gets its private partner.",
   "take": [
    "Remainders shrink numbers quickly",
    "Coprime does not mean prime",
    "Old mathematics makes modern keys"
   ],
   "reading": [
    "Euclid, Elements, Book VII",
    "The Art of Computer Programming, volume 2, by Donald Knuth",
    "An Introduction to the Theory of Numbers by Hardy and Wright"
   ],
   "words": 805,
   "mins": 10
  },
  {
   "n": 19,
   "title": "Random Number Generation",
   "desc": "Entropy, true randomness and the generators that make keys unpredictable.",
   "keys": "entropy, CSPRNG, seed, noise, dice, getRandomValues",
   "lab": "password",
   "related": [
    13,
    41,
    20
   ],
   "sections": [
    {
     "h": "Measuring surprise",
     "t": "**Entropy** counts how many yes-or-no guesses separate an attacker from your secret. A fair coin has 1 bit. A fair die has log₂ 6, about 2.58 bits. A random byte has 8. What matters is how the value was chosen, not how it looks: `Tr0ub4dor` looks messy, but if it came from a common word and predictable swaps, its entropy is low."
    },
    {
     "h": "Three kinds of generator",
     "t": "A **true random** generator measures physical noise such as electrical jitter. An ordinary **pseudo-random** generator stretches a starting value, the seed, into a sequence that is good enough for games. After a few outputs an observer can often predict the rest. A **cryptographically secure** generator, or CSPRNG, also stretches a seed, but predicting its next output is as hard as breaking a strong cipher."
    },
    {
     "h": "What your computer does",
     "t": "The operating system gathers noise from hardware timing, device events and a chip-level source, mixes it into a pool, and feeds a CSPRNG. Programs should ask it: `crypto.getRandomValues` in a browser, `secrets` in Python, `/dev/urandom` on Linux. In 2008 a small edit to OpenSSL in Debian left the process ID as nearly the only source of variation, so just 32,768 keys were possible for each type and size."
    }
   ],
   "history": [
    {
     "y": "1951",
     "t": "Von Neumann jokes that anyone using arithmetic to make random digits is in a state of sin."
    },
    {
     "y": "1955",
     "t": "RAND publishes A Million Random Digits, made with an electronic noise source."
    },
    {
     "y": "2008",
     "t": "A Debian bug is found to have produced guessable keys for about two years."
    },
    {
     "y": "2012",
     "t": "Researchers find thousands of internet devices sharing prime factors because of poor randomness."
    }
   ],
   "terms": [
    {
     "t": "Entropy",
     "d": "A measure, in bits, of how unpredictable a value is."
    },
    {
     "t": "Seed",
     "d": "The starting value from which a generator produces its sequence."
    },
    {
     "t": "CSPRNG",
     "d": "A generator whose output cannot be predicted even after seeing earlier output."
    },
    {
     "t": "True random number generator",
     "d": "A device that draws randomness from a physical process."
    }
   ],
   "check": [
    {
     "q": "Can a CSPRNG be safe if its seed is guessable?",
     "a": "No. The attacker runs the same generator from the same seed and gets the same keys."
    },
    {
     "q": "How many bits of entropy are in a random four-digit PIN?",
     "a": "log₂ 10,000, about 13.3 bits."
    }
   ],
   "quiz": [
    {
     "q": "Which function suits a password reset token?",
     "a": "crypto.getRandomValues",
     "w": [
      "Math.random",
      "The current time",
      "A counter"
     ],
     "why": "Only the first is designed to be unpredictable."
    },
    {
     "q": "Entropy depends on",
     "a": "how the value was chosen",
     "w": [
      "how strange it looks",
      "how long it took to type",
      "the alphabet's name"
     ],
     "why": "A messy string from a predictable recipe is easy to guess."
    },
    {
     "q": "How many bits are in 5 rolls of a fair die, roughly?",
     "a": "12.9",
     "w": [
      "5",
      "30",
      "7.8"
     ],
     "why": "5 × 2.585 is about 12.9."
    },
    {
     "q": "What went wrong in Debian's OpenSSL?",
     "a": "Almost all sources of entropy were removed",
     "w": [
      "The cipher was changed",
      "Keys were published",
      "The keys were sent to a public server by mistake"
     ],
     "why": "Only a small number of keys could ever be produced."
    },
    {
     "q": "Which is a true random source?",
     "a": "Electrical noise in a circuit",
     "w": [
      "A seeded formula",
      "The digits of pi",
      "A shuffled playlist algorithm"
     ],
     "why": "The others follow from a rule or a seed."
    }
   ],
   "practice": [
    {
     "q": "A word is picked at random from a list of 7,776. How many bits does it add?",
     "a": "log₂ 7,776, about 12.9 bits. The list is made for five dice rolls."
    },
    {
     "q": "Why is the time of day a poor seed?",
     "a": "An attacker knows roughly when the key was made. Even at millisecond precision, one day has only 86.4 million values, about 26 bits."
    }
   ],
   "scene": {
    "n": [
     [
      "n",
      "wave",
      0.4,
      0,
      "Physical noise",
      "Heat, jitter and timing that nobody can predict."
     ],
     [
      "p",
      "funnel",
      3.6,
      1.7,
      "Entropy pool",
      "Mixes many weak sources into one strong seed."
     ],
     [
      "g",
      "gear",
      6.8,
      0,
      "CSPRNG",
      "Stretches the seed into as many bytes as needed."
     ],
     [
      "k",
      "key",
      10,
      1.7,
      "Your keys",
      "Unpredictable to everyone else."
     ],
     [
      "m",
      "clock",
      3.6,
      3.6,
      "Clock seed",
      "Looks random. The attacker also owns a clock."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "n",
        "t": "p",
        "k": "open",
        "l": "jitter"
       }
      ],
      "Gather",
      "Many small surprises are collected. No single one has to be perfect."
     ],
     [
      [
       {
        "f": "p",
        "t": "g",
        "k": "open",
        "l": "256 bits"
       }
      ],
      "Seed",
      "Once the pool holds enough entropy it seeds the generator."
     ],
     [
      [
       {
        "f": "g",
        "t": "k",
        "k": "key",
        "l": "key bytes"
       }
      ],
      "Stretch",
      "Seeing one output does not help to predict the next."
     ],
     [
      [
       {
        "f": "m",
        "t": "g",
        "k": "bad",
        "l": "10:42:07"
       }
      ],
      "The bad seed",
      "If the seed is just the time, an attacker tries every moment of the day and rebuilds your key."
     ]
    ]
   },
   "intro": "Ask ten people for a random number from 1 to 10 and far too many will say 7. People are poor at randomness, and simple software is not much better. A key that can be guessed is no key at all. // This chapter covers where unpredictability comes from, how it is measured, and which function to call when you need it.",
   "obj": [
    "Define entropy in bits",
    "Separate true, ordinary and cryptographic generators",
    "Choose the right function in code"
   ],
   "code": {
    "h": "Right and wrong in the browser",
    "t": "// Wrong for secrets: predictable\nconst bad = Math.random();\n\n// Right: 16 random bytes from the system\nconst key = crypto.getRandomValues(new Uint8Array(16));\nconst hex = [...key].map(b => b.toString(16).padStart(2, \"0\")).join(\"\");"
   },
   "demo": {
    "h": "Test your own randomness",
    "s": [
     "Write down 100 coin flips from imagination",
     "Toss a real coin 100 times and record it",
     "Count the longest run of heads in each list",
     "Real lists usually contain a run of six or more, imagined ones rarely do",
     "Ask a friend to guess which is which"
    ]
   },
   "apps": [
    "Session cookies must be unpredictable or accounts can be hijacked",
    "Lotteries use audited physical draws",
    "Cloudflare films a wall of lava lamps as one of its entropy sources"
   ],
   "summary": "Security rests on values an attacker cannot predict. Entropy measures that, physical noise supplies it, and a cryptographic generator stretches it safely.",
   "take": [
    "Count how a value was chosen, not how it looks",
    "Never use an ordinary generator for secrets",
    "Ask the operating system for randomness"
   ],
   "reading": [
    "NIST SP 800-90A, on random bit generators",
    "Heninger and others, Mining Your Ps and Qs, 2012",
    "Randomness 101, in Serious Cryptography, chapter 2"
   ],
   "words": 841,
   "mins": 10
  },
  {
   "n": 20,
   "title": "Cryptographic Attacks",
   "desc": "Brute force, dictionaries, frequency and side channels: how systems really fall.",
   "keys": "brute force, side channel, dictionary, birthday, replay, downgrade",
   "lab": "password",
   "related": [
    9,
    28,
    64
   ],
   "sections": [
    {
     "h": "Searching",
     "t": "**Brute force** tries every key. Each added bit doubles the work. At a trillion guesses a second, 56 bits falls within a day, 80 bits takes about 38,000 years and 128 bits takes about 10¹⁹ years. A **dictionary attack** tries likely values first, which is why human passwords fall while random keys do not."
    },
    {
     "h": "Using structure",
     "t": "Frequency analysis uses the shape of language. The **birthday attack** uses chance: among 23 people two probably share a birthday, and in the same way two inputs with an equal n-bit hash turn up after about 2 to the power n/2 tries, not 2ⁿ. This is why a 128-bit hash gives only 64 bits of protection against collisions."
    },
    {
     "h": "Going round",
     "t": "A **side-channel attack** measures time, power, sound or heat. If a comparison stops at the first wrong character, the time taken reveals how much was right. A **replay attack** resends a valid message, such as *open the gate*. A **downgrade attack** interferes with setup so both sides agree on an old weak version. Defences are constant-time code, a fresh number in each message, and refusing old versions."
    }
   ],
   "history": [
    {
     "y": "1996",
     "t": "Paul Kocher shows that timing measurements can reveal private keys."
    },
    {
     "y": "1998",
     "t": "The EFF's Deep Crack finds a DES key in 56 hours."
    },
    {
     "y": "2014",
     "t": "The POODLE attack uses downgrades to reach the outdated SSL 3.0."
    },
    {
     "y": "2017",
     "t": "Researchers publish the first practical SHA-1 collision, called SHAttered."
    }
   ],
   "terms": [
    {
     "t": "Dictionary attack",
     "d": "Trying likely passwords or phrases before random ones."
    },
    {
     "t": "Side channel",
     "d": "Information leaked by the physical behaviour of a system."
    },
    {
     "t": "Replay attack",
     "d": "Resending a captured valid message to repeat its effect."
    },
    {
     "t": "Birthday attack",
     "d": "Finding two inputs with the same hash faster than expected, using probability."
    }
   ],
   "check": [
    {
     "q": "Why does one more key bit matter?",
     "a": "It doubles the number of keys, so ten more bits multiply the work by about a thousand."
    },
    {
     "q": "Does encryption alone stop replay?",
     "a": "No. The attacker does not need to read a message in order to send it again."
    }
   ],
   "quiz": [
    {
     "q": "How much harder is a 60-bit key than a 50-bit key to brute force?",
     "a": "About 1,000 times",
     "w": [
      "10 times",
      "Twice",
      "60 times"
     ],
     "why": "Two to the power 10 is 1,024."
    },
    {
     "q": "Measuring how long a password check takes is",
     "a": "a side-channel attack",
     "w": [
      "a replay attack",
      "a birthday attack",
      "a dictionary attack"
     ],
     "why": "Time is unintended information."
    },
    {
     "q": "Which defence stops replay?",
     "a": "A fresh number or timestamp in every message",
     "w": [
      "Encrypting the message twice with two separate keys",
      "A bigger font",
      "Hiding the algorithm"
     ],
     "why": "The receiver rejects numbers it has already seen."
    },
    {
     "q": "About how many hashes find a collision in a 128-bit hash?",
     "a": "2⁶⁴",
     "w": [
      "2¹²⁸",
      "2³²",
      "128"
     ],
     "why": "The birthday effect halves the exponent."
    },
    {
     "q": "A downgrade attack makes both sides",
     "a": "use an older, weaker version",
     "w": [
      "reveal their passwords",
      "restart the server",
      "connect through a slower, longer route"
     ],
     "why": "It interferes with negotiation at the start."
    }
   ],
   "practice": [
    {
     "q": "How long does a 40-bit key last at one billion guesses a second?",
     "a": "2⁴⁰ is about 1.1 × 10¹², so about 1,100 seconds, or 18 minutes."
    },
    {
     "q": "A lock on a gate opens when it hears an encrypted OPEN message that never changes. Name the attack and a fix.",
     "a": "Replay. Include a counter or a random challenge so each message works once."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "lock",
      5,
      1.6,
      "The system",
      "A strong cipher inside a real product."
     ],
     [
      "b",
      "dice",
      0.6,
      0,
      "Brute force",
      "Tries every key. Defeated by enough bits."
     ],
     [
      "d",
      "book",
      9.4,
      0,
      "Dictionary",
      "Tries likely passwords first."
     ],
     [
      "t",
      "clock",
      0.6,
      3.3,
      "Timing",
      "Measures how long each answer takes."
     ],
     [
      "r",
      "letter",
      9.4,
      3.3,
      "Replay",
      "Resends yesterday's valid message."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "b",
        "t": "s",
        "k": "bad",
        "l": "2^128 keys"
       }
      ],
      "Through the front",
      "Hopeless against a random 128-bit key, however fast the machine."
     ],
     [
      [
       {
        "f": "d",
        "t": "s",
        "k": "bad",
        "l": "sachin123"
       }
      ],
      "Through the user",
      "A person chose the password, so the attacker guesses as a person would."
     ],
     [
      [
       {
        "f": "t",
        "t": "s",
        "k": "bad",
        "l": "3 ms or 4 ms"
       }
      ],
      "Through the walls",
      "A tiny delay shows that the first letters were right."
     ],
     [
      [
       {
        "f": "r",
        "t": "s",
        "k": "bad",
        "l": "OPEN"
       }
      ],
      "Through the past",
      "The message was valid once. Without a fresh number it is valid again."
     ]
    ]
   },
   "intro": "Attackers seldom break the mathematics. They go round it. They guess the password, listen to the power supply, replay yesterday's message or persuade a server to use an old, weak cipher. // Knowing the families of attack lets you ask better questions of any system: what does this protect against, and what does it leave open?",
   "obj": [
    "Sort attacks into families",
    "Estimate brute-force time from key size",
    "Match a defence to each attack"
   ],
   "code": {
    "h": "A leaky check and a safe one",
    "t": "// Leaky: returns sooner when the first letters are wrong\nfor (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;\n\n// Constant time: always looks at every character\nlet diff = 0;\nfor (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);\nreturn diff === 0;"
   },
   "demo": {
    "h": "Play the timing game",
    "s": [
     "Ask a friend to write a secret three-digit number",
     "You guess, and they check digit by digit, saying stop at the first wrong digit",
     "Note where they stop each time",
     "Count how many guesses you need",
     "Repeat with them saying only yes or no, and compare: about 15 guesses against about 500"
    ]
   },
   "apps": [
    "Smart card makers add noise to hide power patterns",
    "Garage remotes use rolling codes to defeat replay",
    "Browsers dropped SSL 3.0 and early TLS to stop downgrades"
   ],
   "summary": "Attacks search, exploit structure or avoid the mathematics entirely. Sound systems use enough bits, leave no pattern, leak nothing through behaviour and refuse stale or outdated messages.",
   "take": [
    "Each extra bit doubles the search",
    "Hash strength against collisions is half its length",
    "Many real breaks come from the implementation"
   ],
   "reading": [
    "Paul Kocher, Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, 1996",
    "Security Engineering by Ross Anderson, chapter 19",
    "Applied Cryptography by Bruce Schneier"
   ],
   "words": 819,
   "mins": 10
  }
 ],
 "title": "Classical Encryption & Secret Codes",
 "level": "Beginner",
 "desc": "The building blocks: substitution, transposition, binary, XOR, primes and randomness.",
 "objectives": [
  "Work with the operations inside every modern cipher",
  "Do modular arithmetic with confidence",
  "Judge whether a source of randomness is safe"
 ],
 "prereq": [
  "Course 1, or knowledge of the Caesar cipher",
  "Multiplication and division"
 ],
 "outcomes": [
  "Encrypt a byte with XOR by hand",
  "Find a greatest common divisor with Euclid's method",
  "Explain perfect secrecy and why it is rarely practical"
 ]
});
