K.courses.push({
 "id": 1,
 "chapters": [
  {
   "n": 1,
   "title": "The History of Secrets",
   "desc": "How rulers, soldiers and merchants kept messages private long before computers existed.",
   "keys": "ancient, messenger, Histiaeus, Herodotus, cipher origin",
   "lab": null,
   "related": [
    3,
    5,
    10
   ],
   "sections": [
    {
     "h": "Guard the messenger",
     "t": "The simplest protection is a person you trust. Persian and Roman rulers ran relay systems of riders, and sealed letters showed whether anyone had opened them on the way. A seal does not stop reading. It only reveals it afterwards, which security engineers now call **tamper evidence**. // The weakness is plain: capture, bribe or question the rider, and the secret is gone."
    },
    {
     "h": "Hide the message",
     "t": "Herodotus tells how Histiaeus shaved a slave's head, tattooed a message on the scalp and waited for the hair to grow before sending him to Aristagoras. Nobody searching the traveller would see writing. Hiding the fact that a message exists is **steganography**. It works until someone knows where to look, and then it fails completely."
    },
    {
     "h": "Change the message",
     "t": "A Mesopotamian clay tablet from about 1500 BCE records a pottery glaze recipe using unusual sign choices, apparently to keep it from other craftsmen. This is the seed of **cryptography**: leave the message in plain sight but make it unreadable without shared knowledge. That shared knowledge became the idea of a key, which can be replaced when it leaks."
    }
   ],
   "history": [
    {
     "y": "c. 1500 BCE",
     "t": "A Mesopotamian tablet disguises a pottery glaze recipe with rare sign values."
    },
    {
     "y": "5th century BCE",
     "t": "Herodotus records hidden messages, including the tattooed scalp of a messenger."
    },
    {
     "y": "9th century",
     "t": "Al-Kindi in Baghdad writes the first known explanation of breaking ciphers by counting letters."
    },
    {
     "y": "1586",
     "t": "Mary, Queen of Scots is convicted after Walsingham's office deciphers her letters."
    }
   ],
   "terms": [
    {
     "t": "Steganography",
     "d": "Hiding the existence of a message."
    },
    {
     "t": "Cryptography",
     "d": "Making a message unreadable without a key, while leaving it visible."
    },
    {
     "t": "Tamper evidence",
     "d": "A feature that shows whether something was opened or altered."
    },
    {
     "t": "Plaintext",
     "d": "The readable message before protection is applied."
    }
   ],
   "check": [
    {
     "q": "Why is a wax seal not a form of encryption?",
     "a": "The words under the seal stay readable. The seal only shows that someone looked."
    },
    {
     "q": "What advantage does a key have over a hiding place?",
     "a": "If a key leaks you can pick a new key and keep the same system. If a hiding place leaks, the whole method is spoiled."
    }
   ],
   "quiz": [
    {
     "q": "What did Histiaeus use to conceal his message?",
     "a": "Hair grown over a tattooed scalp",
     "w": [
      "A leather strip on a rod",
      "A page sewn inside the lining of a coat",
      "Invisible ink on papyrus"
     ],
     "why": "The story in Herodotus describes a tattoo hidden by regrown hair."
    },
    {
     "q": "Which property does an unbroken wax seal provide?",
     "a": "Evidence that nobody opened the letter",
     "w": [
      "A guarantee the letter is true",
      "Protection against the letter being lost",
      "Scrambling of the text"
     ],
     "why": "A seal shows tampering. It does nothing to the words."
    },
    {
     "q": "Hiding that a message exists is called",
     "a": "steganography",
     "w": [
      "cryptanalysis",
      "authentication",
      "transposition"
     ],
     "why": "The Greek roots mean covered writing."
    },
    {
     "q": "Which early text used unusual signs to protect a trade secret?",
     "a": "A Mesopotamian glaze recipe",
     "w": [
      "A Roman general's letters to his officers",
      "The Domesday Book",
      "Caesar's Gallic War"
     ],
     "why": "The tablet dates from about 1500 BCE and disguises a recipe."
    },
    {
     "q": "What is the main weakness of relying on a messenger?",
     "a": "A person can be captured or persuaded",
     "w": [
      "Messages arrive in the wrong order",
      "Letters cannot be sealed",
      "It only works for short texts"
     ],
     "why": "The protection depends entirely on one human being."
    }
   ],
   "practice": [
    {
     "q": "Sort these into guard, hide or change: a bank vault, invisible ink, a scrambled TV signal, an armoured van.",
     "a": "Vault and van guard. Invisible ink hides. The scrambled signal is changed."
    },
    {
     "q": "Write one sentence on why hiding and changing are stronger together.",
     "a": "If a searcher finds the hidden message, they still face text they cannot read, so two separate defences must fail."
    }
   ],
   "scene": {
    "n": [
     [
      "h",
      "person",
      0.6,
      0,
      "Histiaeus",
      "Wants to send word to Aristagoras without the Persians knowing."
     ],
     [
      "r",
      "person",
      5,
      1.7,
      "Messenger",
      "Carries the message. The weakest point if he is searched."
     ],
     [
      "g",
      "spy",
      5,
      3.6,
      "Road guard",
      "Searches travellers for writing."
     ],
     [
      "a",
      "woman",
      9.4,
      0,
      "Aristagoras",
      "Receives the messenger and knows to shave his head."
     ],
     [
      "s",
      "letter",
      1.4,
      3.4,
      "Sealed letter",
      "A seal shows whether it was opened, not what stopped it."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "h",
        "t": "r",
        "k": "open",
        "l": "tattoo"
       }
      ],
      "Hide it",
      "The message goes on the messenger's scalp and the hair grows back over it."
     ],
     [
      [
       {
        "f": "g",
        "t": "r",
        "k": "bad",
        "l": "search"
       }
      ],
      "The search",
      "A guard checks bags and clothes. He finds nothing, because he does not know there is a message at all."
     ],
     [
      [
       {
        "f": "r",
        "t": "a",
        "k": "open",
        "l": "message"
       }
      ],
      "Arrival",
      "Aristagoras shaves the messenger's head and reads the order to revolt."
     ],
     [
      [
       {
        "f": "g",
        "t": "s",
        "k": "bad",
        "l": "opened"
       }
      ],
      "Compare a seal",
      "A sealed letter would have been noticed at once. The seal would only prove that the guard had read it."
     ]
    ]
   },
   "intro": "Every society that learned to write soon had something it did not want everyone to read. A general needed orders to reach the front unread. A potter wanted a glaze recipe kept from rivals. This chapter follows the three answers people found: guard the messenger, hide the message, or change the message. // Modern security still uses all three. A locked server room guards, a hidden watermark hides, and encryption changes.",
   "obj": [
    "Name the three oldest ways to protect a message",
    "Place key inventions in order",
    "Explain why trusted messengers were not enough"
   ],
   "code": {
    "h": "Three protections applied to one message",
    "t": "message:  ATTACK AT DAWN\nguard:    rider + wax seal      -> reader sees it if the rider is caught\nhide:     tattoo under hair     -> reader sees it if they know the trick\nchange:   DWWDFN DW GDZQ        -> reader sees it only with the key (shift 3)"
   },
   "demo": {
    "h": "Test the three methods at home",
    "s": [
     "Write one short sentence on three slips of paper",
     "Fold the first and seal it with a sticker you have signed across the edge",
     "Write the second in lemon juice, let it dry, and leave it among blank sheets",
     "Shift every letter of the third by three places",
     "Ask a friend to read each one, and note which clue gave each slip away"
    ]
   },
   "apps": [
    "Tamper-evident caps on medicine work like a wax seal",
    "Diplomatic bags are still carried by trusted couriers",
    "Phone encryption changes data so a stolen handset gives up nothing readable"
   ],
   "summary": "People protected messages by guarding the carrier, hiding the writing or altering the text. Only alteration with a key survives being found, which is why cryptography grew into the main tool.",
   "take": [
    "Guarding, hiding and changing are three separate defences",
    "Seals reveal tampering but do not prevent reading",
    "A replaceable key beats a hiding place that can be used once"
   ],
   "reading": [
    "The Codebreakers by David Kahn, the standard history of the subject",
    "The Code Book by Simon Singh, chapter 1",
    "Herodotus, Histories, Book 5, for the tattooed messenger"
   ],
   "words": 953,
   "mins": 11
  },
  {
   "n": 2,
   "title": "Why Secrets Matter",
   "desc": "Privacy, confidentiality and trust, and what breaks when they disappear.",
   "keys": "privacy, confidentiality, trust, CIA, Kerckhoffs",
   "lab": null,
   "related": [
    1,
    61,
    79
   ],
   "sections": [
    {
     "h": "Four different promises",
     "t": "**Confidentiality** means only chosen people can read something. **Integrity** means it has not been altered. **Authenticity** means it came from who it claims. **Privacy** is wider: it is a person's say over how information about them is used. // A hospital may keep records perfectly confidential from hackers and still breach privacy by selling them to an advertiser."
    },
    {
     "h": "Trust is a cost",
     "t": "Every system asks you to trust someone. When you post a letter you trust the postal service, the sorting office and the neighbour who signs for it. Good design shrinks that list. End-to-end encryption, for example, removes the messaging company from the people you must trust with your words. // Asking *who could read this, and who would know?* is the most useful habit in security."
    },
    {
     "h": "Secrets should be small",
     "t": "In 1883 Auguste Kerckhoffs argued that a military cipher must stay safe even if the enemy captures the machine and the manual. Only the key should need to be secret. A method used by thousands of people will leak. A key can be changed in a minute. Modern standards such as AES are published in full for this reason, so that experts can attack them in the open."
    }
   ],
   "history": [
    {
     "y": "1883",
     "t": "Auguste Kerckhoffs publishes his principles for military ciphers in a French journal."
    },
    {
     "y": "1890",
     "t": "Warren and Brandeis publish The Right to Privacy in the Harvard Law Review."
    },
    {
     "y": "1948",
     "t": "Article 12 of the Universal Declaration of Human Rights protects privacy and correspondence."
    }
   ],
   "terms": [
    {
     "t": "Confidentiality",
     "d": "Only authorised people can read the information."
    },
    {
     "t": "Integrity",
     "d": "The information has not been changed without permission."
    },
    {
     "t": "Authenticity",
     "d": "The information really comes from its claimed source."
    },
    {
     "t": "Kerckhoffs's principle",
     "d": "A system must stay secure when everything about it except the key is public."
    }
   ],
   "check": [
    {
     "q": "Can data be confidential and still breach privacy?",
     "a": "Yes. A company can protect records from outsiders while using them in ways the person never agreed to."
    },
    {
     "q": "Why publish an encryption method?",
     "a": "Open methods are tested by many experts. Weaknesses are found and fixed before attackers rely on them."
    }
   ],
   "quiz": [
    {
     "q": "An attacker changes the amount on a payment but never reads anything else. What failed?",
     "a": "Integrity",
     "w": [
      "Confidentiality",
      "Privacy",
      "Availability"
     ],
     "why": "The content was altered, which is an integrity failure."
    },
    {
     "q": "According to Kerckhoffs, what must stay secret?",
     "a": "The key only",
     "w": [
      "The algorithm and the key",
      "The machine design",
      "The length of the message"
     ],
     "why": "The system must survive the enemy knowing everything else."
    },
    {
     "q": "Which is a privacy failure rather than a confidentiality failure?",
     "a": "A shop sells purchase history it was allowed to hold",
     "w": [
      "A thief copies a password file",
      "A letter is opened in transit",
      "A clerk leaves the filing cabinet unlocked and papers vanish"
     ],
     "why": "The holder was authorised to have the data but used it beyond what people expected."
    },
    {
     "q": "A fake email that copies your bank's logo attacks which promise?",
     "a": "Authenticity",
     "w": [
      "Availability",
      "Integrity of your bank's database",
      "Confidentiality of the logo"
     ],
     "why": "It pretends to come from a source that did not send it."
    },
    {
     "q": "What does good security design try to do with trust?",
     "a": "Reduce the number of parties who must be trusted",
     "w": [
      "Trust everyone equally",
      "Replace every trusted person with a longer written policy",
      "Replace trust with longer documents"
     ],
     "why": "Fewer trusted parties means fewer ways to fail."
    }
   ],
   "practice": [
    {
     "q": "A school posts exam marks by roll number on a public board. Which promise is at risk?",
     "a": "Confidentiality, because roll numbers are easy to match to students, and privacy, because students had no say."
    },
    {
     "q": "Name one secret in your home that follows Kerckhoffs's principle and one that breaks it.",
     "a": "A door lock follows it: the design is known, the key is yours. A spare key under the mat breaks it, since knowing the method is enough."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "person",
      0.6,
      1,
      "Patient",
      "Shares a health problem with one person."
     ],
     [
      "d",
      "woman",
      5,
      0,
      "Doctor",
      "An authorised reader with a duty to stay silent."
     ],
     [
      "r",
      "data",
      9.4,
      1,
      "Records",
      "Must be readable by staff and unchanged."
     ],
     [
      "a",
      "crowd",
      5,
      3.4,
      "Advertiser",
      "Would pay to know what the patient has."
     ],
     [
      "t",
      "spy",
      9.4,
      3.4,
      "Tamperer",
      "Wants to alter the record."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "d",
        "k": "lock",
        "l": "symptoms"
       }
      ],
      "Confidentiality",
      "The patient tells the doctor. Nobody else in the building should learn it."
     ],
     [
      [
       {
        "f": "d",
        "t": "r",
        "k": "open",
        "l": "record"
       }
      ],
      "Integrity",
      "The note is stored. If a dose changes from 5 mg to 50 mg, secrecy alone has not kept the patient safe."
     ],
     [
      [
       {
        "f": "t",
        "t": "r",
        "k": "bad",
        "l": "5 to 50"
       }
      ],
      "An alteration",
      "The tamperer never needed to read anything. Changing one figure is enough to do harm."
     ],
     [
      [
       {
        "f": "r",
        "t": "a",
        "k": "bad",
        "l": "sold"
       }
      ],
      "Privacy",
      "The clinic sells the list. No hacker was involved, yet the patient lost control of the story."
     ]
    ]
   },
   "intro": "You close the door when you see a doctor. You cover the keypad at a cash machine. Neither act means you have done something wrong. Some information has a proper audience, and harm follows when it reaches a different one. // Security has words for these ideas, and they are often mixed up. This chapter separates them, because each one needs a different tool.",
   "obj": [
    "Define privacy, confidentiality, integrity and authenticity",
    "Match each to a real failure",
    "State Kerckhoffs's principle"
   ],
   "code": {
    "h": "Which promise failed?",
    "t": "event                                   broken promise\n------------------------------------    ---------------\nneighbour reads your bank letter        confidentiality\nexam mark changed from 58 to 85         integrity\nemail claims to be from your bank       authenticity\napp sells your location history         privacy"
   },
   "demo": {
    "h": "Audit one app on your phone",
    "s": [
     "Pick an app you use daily",
     "List what it knows: contacts, location, photos, messages",
     "Write who can read each item: you, friends, the company, advertisers",
     "Open its permission page and turn off one item it does not need",
     "Check that the app still does what you want"
    ]
   },
   "apps": [
    "Doctors and lawyers have legal duties of confidentiality",
    "Trade secrets protect recipes and designs for as long as they stay secret",
    "Ballot secrecy stops voters being bribed or threatened"
   ],
   "summary": "Confidentiality, integrity, authenticity and privacy are separate promises, each with its own failures. Strong systems keep the secret small, usually a key, and need as little trust as possible.",
   "take": [
    "Name the promise before choosing the tool",
    "Only the key should need to be secret",
    "Ask who could read this and who would know"
   ],
   "reading": [
    "Auguste Kerckhoffs, La cryptographie militaire, 1883",
    "Security Engineering by Ross Anderson, chapter 1",
    "Data and Goliath by Bruce Schneier"
   ],
   "words": 902,
   "mins": 11
  },
  {
   "n": 3,
   "title": "Ancient Secret Writing",
   "desc": "Hidden messages and steganography, from wax tablets to image pixels.",
   "keys": "steganography, invisible ink, Demaratus, hidden, LSB, microdot",
   "lab": null,
   "related": [
    1,
    14,
    48
   ],
   "sections": [
    {
     "h": "Hiding places through history",
     "t": "Pliny the Elder described ink made from plant sap that appeared when warmed. Aeneas Tacticus, writing on siege warfare, suggested marking letters in an ordinary text with tiny dots so the marked letters spelled the message. In the Second World War agents used **microdots**, a page photographed down to the size of a full stop."
    },
    {
     "h": "Hiding inside numbers",
     "t": "A digital photo stores each colour as a number from 0 to 255. Changing 200 to 201 is invisible to the eye. If you replace the last bit of each number with a bit of your message, the picture looks the same and carries a hidden text. This is **least significant bit** embedding. An image of one million pixels with three colours each can hold about 375,000 bytes."
    },
    {
     "h": "Why hiding is not enough",
     "t": "Hidden messages leave traces. Replacing the last bits with message data changes the statistics of an image, and tools for **steganalysis** measure exactly that. Re-saving a picture as JPEG also destroys the hidden bits. Careful users encrypt first and hide second, so discovery reveals only noise."
    }
   ],
   "history": [
    {
     "y": "c. 480 BCE",
     "t": "Demaratus hides a warning under the wax of a writing tablet."
    },
    {
     "y": "4th century BCE",
     "t": "Aeneas Tacticus describes marking letters in ordinary text to spell a message."
    },
    {
     "y": "1st century",
     "t": "Pliny the Elder records ink from plant sap that shows when heated."
    },
    {
     "y": "1499",
     "t": "Trithemius writes Steganographia, which gives the field its name."
    }
   ],
   "terms": [
    {
     "t": "Least significant bit",
     "d": "The last binary digit of a number, which changes its value by only 1."
    },
    {
     "t": "Microdot",
     "d": "A page of text photographically reduced to the size of a full stop."
    },
    {
     "t": "Steganalysis",
     "d": "Detecting hidden messages, usually by finding unusual statistics."
    },
    {
     "t": "Cover",
     "d": "The innocent object, such as a photo, that carries a hidden message."
    }
   ],
   "check": [
    {
     "q": "Why encrypt before hiding?",
     "a": "If the hiding place is found, the finder still cannot read the content."
    },
    {
     "q": "What ruins a message hidden in the last bits of a photo?",
     "a": "Anything that recalculates the pixel values, such as JPEG compression, resizing or a filter."
    }
   ],
   "quiz": [
    {
     "q": "How did Demaratus hide his warning?",
     "a": "Writing on the wood beneath the wax",
     "w": [
      "Shifting the letters by three",
      "Writing in plant sap that appeared near a flame",
      "Pricking letters in a scroll"
     ],
     "why": "The wax was scraped off, he wrote on the wood, then new wax covered it."
    },
    {
     "q": "Changing the last bit of a colour value alters it by at most",
     "a": "1",
     "w": [
      "8",
      "128",
      "255"
     ],
     "why": "The last bit is worth one, so the change cannot be seen."
    },
    {
     "q": "What is steganalysis?",
     "a": "Finding signs that a message is hidden",
     "w": [
      "Creating invisible ink",
      "Compressing pictures",
      "Breaking a cipher by counting letters"
     ],
     "why": "It studies covers for traces of hidden data."
    },
    {
     "q": "Which step usually destroys least-significant-bit data?",
     "a": "Saving again as JPEG",
     "w": [
      "Copying the file unchanged",
      "Renaming the file",
      "Emailing it in a zip"
     ],
     "why": "JPEG changes pixel values, so the last bits are lost."
    },
    {
     "q": "Steganography without encryption fails when",
     "a": "someone knows where to look",
     "w": [
      "the message is short",
      "the cover is a photograph",
      "the reader has the key"
     ],
     "why": "There is no second barrier once the hiding place is known."
    }
   ],
   "practice": [
    {
     "q": "Hide the bits 1 0 1 in the values 40, 41 and 42.",
     "a": "40 becomes 41, 41 becomes 40, and 42 becomes 43. The last bits are now 1, 0, 1."
    },
    {
     "q": "How many colour values do you need to hide a 20-letter message in 8-bit characters?",
     "a": "160 bits, so 160 values, or about 54 pixels with three colours each."
    }
   ],
   "scene": {
    "n": [
     [
      "d",
      "person",
      0.6,
      0,
      "Demaratus",
      "A Spartan exile living at the Persian court."
     ],
     [
      "w",
      "doc",
      5,
      0,
      "Blank tablet",
      "Looks unused. The message sits on the wood under the wax."
     ],
     [
      "g",
      "spy",
      5,
      2.6,
      "Road guards",
      "See an empty tablet and let it pass."
     ],
     [
      "s",
      "woman",
      9.4,
      0,
      "Gorgo",
      "Works out that the wax should be scraped away."
     ],
     [
      "p",
      "grid",
      9.4,
      2.6,
      "Photo pixels",
      "The modern version: message bits in the last binary digit."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "d",
        "t": "w",
        "k": "open",
        "l": "warning"
       }
      ],
      "Write, then cover",
      "Demaratus scrapes off the wax, writes on the wood, and pours fresh wax over it."
     ],
     [
      [
       {
        "f": "g"
       },
       {
        "f": "w",
        "t": "s",
        "k": "open",
        "l": "blank?"
       }
      ],
      "Past the guards",
      "An empty tablet raises no suspicion."
     ],
     [
      [
       {
        "f": "s"
       },
       {
        "f": "w"
       }
      ],
      "Scrape and read",
      "Gorgo suggests looking beneath the wax. Sparta learns of the invasion."
     ],
     [
      [
       {
        "f": "w",
        "t": "p",
        "k": "open",
        "l": "01001101"
       }
      ],
      "The same trick today",
      "The wax is now an ordinary photo. The wood is the last bit of every colour."
     ]
    ]
   },
   "intro": "In 480 BCE, by Herodotus's account, a blank wax tablet reached Sparta. Nobody could see its purpose until Gorgo, the wife of Leonidas, suggested scraping off the wax. On the wood beneath, the exile Demaratus had written a warning that Xerxes planned to invade. // The trick was not a code. Anyone who scraped the wax could read it. Its strength was that nobody thought to try.",
   "obj": [
    "Explain how steganography differs from encryption",
    "Describe classical and digital hiding methods",
    "Hide a letter inside image data by hand"
   ],
   "code": {
    "h": "Hide the letter M in eight colour values",
    "t": "M = 77 = 01001101\nbefore: 200 137  54  91 180  33 222 118\nbits:     0   1   0   0   1   1   0   1\nafter:  200 137  54  90 181  33 222 119\nLargest change to any colour: 1 out of 255"
   },
   "demo": {
    "h": "Mark a message in a page",
    "s": [
     "Take a printed page of any newspaper",
     "Choose a message of about ten letters",
     "Working from the top, put a pinprick under each next letter you need",
     "Give the page to a partner and tell them only to hold it to the light",
     "Discuss how a suspicious guard might notice it"
    ]
   },
   "apps": [
    "Many colour laser printers add faint yellow dots that encode the printer and date",
    "Film studios watermark review copies to trace leaks",
    "Watermarks can label pictures made by AI systems"
   ],
   "summary": "Steganography hides the existence of a message, from wax tablets to pixel values. It works only while nobody looks, so it is best used on top of encryption.",
   "take": [
    "Hidden is not the same as scrambled",
    "Digital media has room for invisible data",
    "Encrypt first, then hide"
   ],
   "reading": [
    "Herodotus, Histories, Book 7, for the tablet story",
    "Information Hiding by Katzenbeisser and Petitcolas",
    "Disappearing Cryptography by Peter Wayner"
   ],
   "words": 878,
   "mins": 11
  },
  {
   "n": 4,
   "title": "Caesar Cipher",
   "desc": "Substitution and shifting: the simplest cipher, and why 25 guesses defeat it.",
   "keys": "shift, substitution, ROT13, Julius Caesar, brute force",
   "lab": "caesar",
   "related": [
    6,
    7,
    11
   ],
   "sections": [
    {
     "h": "The method",
     "t": "Write the alphabet, then write it again beneath, slid along by the key. With a shift of 3, A sits above D and X wraps round to A. To encrypt, read downwards. To decrypt, read upwards. The slide amount is the **key**, and both people must know it."
    },
    {
     "h": "The arithmetic",
     "t": "Number the letters A = 0 to Z = 25. Encryption is `C = (P + k) mod 26` and decryption is `P = (C − k) mod 26`. The `mod 26` part means *keep the remainder after dividing by 26*, which is what wraps Z back to A. H is 7, so with k = 3 it becomes 10, which is K."
    },
    {
     "h": "Why it fails",
     "t": "There are only 25 useful keys, because a shift of 26 returns the original. An attacker tries all of them in a minute and reads the one line that makes sense. This is a **brute-force attack**. The size of the key space is the first question to ask of any cipher. Note too that the pattern of the language survives: the commonest letter is still commonest, only renamed."
    }
   ],
   "history": [
    {
     "y": "c. 58 BCE",
     "t": "Caesar uses shifted letters in correspondence during the Gallic Wars."
    },
    {
     "y": "c. 121 CE",
     "t": "Suetonius describes the shift of three in his life of Caesar."
    },
    {
     "y": "1980s",
     "t": "Internet forums adopt ROT13, a shift of 13, to hide spoilers and jokes."
    }
   ],
   "terms": [
    {
     "t": "Caesar cipher",
     "d": "A cipher that shifts every letter by the same fixed amount."
    },
    {
     "t": "Key",
     "d": "The secret value that controls how a cipher transforms a message."
    },
    {
     "t": "Key space",
     "d": "The set of all possible keys."
    },
    {
     "t": "Brute-force attack",
     "d": "Trying every possible key until one works."
    }
   ],
   "check": [
    {
     "q": "Why is ROT13 its own inverse?",
     "a": "Shifting by 13 twice makes 26, which is a full turn of the alphabet."
    },
    {
     "q": "Does a shift of 29 add security?",
     "a": "No. 29 mod 26 is 3, so it is identical to a shift of 3."
    }
   ],
   "quiz": [
    {
     "q": "Encrypt ZOO with a shift of 3.",
     "a": "CRR",
     "w": [
      "WLL",
      "CPP",
      "BQQ"
     ],
     "why": "Z wraps round to C and each O becomes R."
    },
    {
     "q": "How many different useful shifts are there?",
     "a": "25",
     "w": [
      "26",
      "13",
      "676"
     ],
     "why": "Shifts 1 to 25. Shift 0 or 26 changes nothing."
    },
    {
     "q": "Decrypt KHOOR, made with shift 3.",
     "a": "HELLO",
     "w": [
      "JELLO",
      "NKRRU",
      "HALLO"
     ],
     "why": "Each letter moves back three places."
    },
    {
     "q": "What does mod 26 do in the formula?",
     "a": "Wraps past Z back to A",
     "w": [
      "Removes vowels",
      "Doubles the shift",
      "Counts the letters"
     ],
     "why": "Taking the remainder keeps every result from 0 to 25."
    },
    {
     "q": "Which fact makes brute force practical here?",
     "a": "The key space is tiny",
     "w": [
      "The ciphertext is short",
      "The alphabet is public",
      "The message has spaces"
     ],
     "why": "Twenty-five attempts is trivial, even by hand."
    }
   ],
   "practice": [
    {
     "q": "Encrypt MEET AT NOON with shift 5.",
     "a": "RJJY FY STTS."
    },
    {
     "q": "You intercept GWC and know it is a Caesar cipher. List the word it hides if the key is 8.",
     "a": "Back 8: G to Y, W to O, C to U. The word is YOU."
    }
   ],
   "scene": {
    "n": [
     [
      "c",
      "person",
      0.6,
      0,
      "Caesar",
      "Chooses the key: 3."
     ],
     [
      "w",
      "wheel",
      3.6,
      1.7,
      "Shift wheel",
      "Turns each letter forward by the key."
     ],
     [
      "r",
      "letter",
      6.6,
      0,
      "Courier",
      "Carries KHOOR, which means nothing to him."
     ],
     [
      "o",
      "person",
      10,
      1.7,
      "Officer",
      "Knows the key and turns the wheel back."
     ],
     [
      "g",
      "spy",
      6.6,
      3.5,
      "Interceptor",
      "Has the ciphertext and 25 guesses to make."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c",
        "t": "o",
        "k": "key",
        "l": "key 3"
       }
      ],
      "Agree on the key",
      "Caesar and his officer settle on 3 before they part. The key never travels with the letter."
     ],
     [
      [
       {
        "f": "c",
        "t": "w",
        "k": "open",
        "l": "HELLO"
       },
       {
        "f": "w",
        "t": "r",
        "k": "lock",
        "l": "KHOOR"
       }
      ],
      "Shift",
      "Every letter moves forward three places. H becomes K, E becomes H."
     ],
     [
      [
       {
        "f": "r",
        "t": "o",
        "k": "lock",
        "l": "KHOOR"
       },
       {
        "f": "o"
       }
      ],
      "Shift back",
      "The officer moves each letter back three and reads HELLO."
     ],
     [
      [
       {
        "f": "r",
        "t": "g",
        "k": "lock",
        "l": "KHOOR"
       },
       {
        "f": "g"
       }
      ],
      "Try them all",
      "The interceptor writes out 25 lines: JGNNQ, IFMMP, HELLO. The third one is English."
     ]
    ]
   },
   "intro": "Suetonius reports that Julius Caesar wrote private letters by moving each letter three places down the alphabet, so A became D. To a reader who had never met the idea, it looked like nonsense. // It is the best place to begin, because it already contains every part of a modern cipher: a method, a key, a plaintext and a ciphertext.",
   "obj": [
    "Encrypt and decrypt with any shift",
    "Write the cipher as arithmetic",
    "Explain why a small key space is fatal"
   ],
   "code": {
    "h": "A complete Caesar cipher in JavaScript",
    "t": "const caesar = (text, k) =>\n  text.toUpperCase().replace(/[A-Z]/g, c =>\n    String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65));\n\ncaesar(\"RIVER\", 3)    // \"ULYHU\"\ncaesar(\"ULYHU\", -3)   // \"RIVER\""
   },
   "demo": {
    "h": "Break one without the key",
    "s": [
     "Type a message in the lab and choose a shift you will not reveal",
     "Copy the result to a friend",
     "Ask them to open the list of all 25 shifts",
     "Time how long it takes to spot the readable line",
     "Repeat with a three-letter message and notice that several lines may look plausible"
    ]
   },
   "apps": [
    "ROT13 hides puzzle answers, where the aim is avoiding accidents and not security",
    "Children's code wheels teach the idea of a key",
    "It remains the standard first exercise in cryptanalysis"
   ],
   "summary": "The Caesar cipher slides the alphabet by a fixed key. It is easy to use and easier to break, because only 25 keys exist and language patterns remain.",
   "take": [
    "A cipher is a method plus a key",
    "Modular arithmetic wraps the alphabet",
    "A small key space means no security"
   ],
   "reading": [
    "Suetonius, Life of Julius Caesar, section 56",
    "The Code Book by Simon Singh, chapter 1",
    "Cryptography I, lecture 1, by Dan Boneh on Coursera"
   ],
   "words": 774,
   "mins": 10
  },
  {
   "n": 5,
   "title": "The Scytale Cipher",
   "desc": "A strip, a rod and the first transposition: rearranging letters instead of replacing them.",
   "keys": "scytale, Sparta, transposition, rod, columns",
   "lab": null,
   "related": [
    12,
    4,
    1
   ],
   "sections": [
    {
     "h": "How the rod mixes letters",
     "t": "Suppose four letters fit around the rod. Writing along it fills a grid with four rows. Unwinding reads the grid down the columns. The key is the number of rows, which is set by the thickness of the rod. A receiver with a thinner rod sees the wrong letters side by side."
    },
    {
     "h": "Transposition keeps every letter",
     "t": "A Caesar cipher changes the letters but leaves them in place. A scytale leaves the letters alone and moves them. So the ciphertext contains exactly the same letters as the message. If a scrambled text has the usual share of E, T and A, you are probably looking at **transposition**."
    },
    {
     "h": "Breaking it",
     "t": "A message of 24 letters can only fill a full grid in a few ways: 2 × 12, 3 × 8, 4 × 6 and their opposites. Try each and look for words. The strip itself even helps, since an attacker can wrap it around a cone and slide it until words appear, an idea popularly credited to Aristotle."
    }
   ],
   "history": [
    {
     "y": "7th century BCE",
     "t": "The poet Archilochus mentions a scytale, though not clearly as a cipher."
    },
    {
     "y": "c. 100 CE",
     "t": "Plutarch describes Spartan officials wrapping message strips around matched rods."
    },
    {
     "y": "1998",
     "t": "Historian Thomas Kelly argues the scytale was a message stick, not a cipher device."
    }
   ],
   "terms": [
    {
     "t": "Scytale",
     "d": "A rod around which a strip was wrapped to write or read a message."
    },
    {
     "t": "Transposition",
     "d": "Changing the order of letters without changing the letters."
    },
    {
     "t": "Grid width",
     "d": "The number of columns used to lay out a transposition cipher."
    },
    {
     "t": "Anagram",
     "d": "A rearrangement of the letters of a word or phrase."
    }
   ],
   "check": [
    {
     "q": "How can you tell a scytale text from a Caesar text?",
     "a": "Count the letters. A scytale keeps normal letter frequencies, while a Caesar shift moves the peaks to other letters."
    },
    {
     "q": "What plays the part of the key?",
     "a": "The thickness of the rod, which sets how many letters fit around it."
    }
   ],
   "quiz": [
    {
     "q": "What does a transposition cipher change?",
     "a": "The order of the letters",
     "w": [
      "The identity of the letters",
      "The number of letters",
      "The alphabet used"
     ],
     "why": "The same letters appear in a new order."
    },
    {
     "q": "A 15-letter message fills a grid with 3 rows. How many columns are there?",
     "a": "5",
     "w": [
      "3",
      "12",
      "45"
     ],
     "why": "Fifteen divided by three is five."
    },
    {
     "q": "Write ATTACK in 2 rows of 3 and read down the columns.",
     "a": "AATCTK",
     "w": [
      "ATTACK",
      "AACTKT",
      "KCATTA"
     ],
     "why": "Rows ATT and ACK give the columns AA, TC, TK."
    },
    {
     "q": "Which sign suggests transposition and not substitution?",
     "a": "E and T are still the commonest letters",
     "w": [
      "Every word is five letters long",
      "Each letter appears exactly as often as every other",
      "Letters never repeat"
     ],
     "why": "The letters themselves have not changed, so their counts look like normal text."
    },
    {
     "q": "What do historians debate about the scytale?",
     "a": "Whether it was really used for secrecy",
     "w": [
      "Whether Sparta existed",
      "Whether paper was available",
      "Whether its rods were made of wood or of bronze"
     ],
     "why": "Some scholars read the early sources as describing only a message stick."
    }
   ],
   "practice": [
    {
     "q": "Encrypt SEND MORE FOOD (12 letters) in 2 rows of 6.",
     "a": "Rows SENDMO and REFOOD. Reading down the columns gives SREENFDOMOOD."
    },
    {
     "q": "Decrypt HHIEDMEATP, made with 2 rows of 5.",
     "a": "Take every other letter: HIDET, then HEMAP. Joined and spaced: HIDE THE MAP."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "person",
      0.6,
      0,
      "Ephor",
      "A Spartan official at home, holding rod one."
     ],
     [
      "r",
      "rod",
      3.6,
      1.7,
      "Rod, 4 around",
      "Its thickness is the key."
     ],
     [
      "p",
      "scroll",
      6.6,
      0,
      "Strip",
      "Unwound, it shows a jumble."
     ],
     [
      "g",
      "person",
      10,
      1.7,
      "General",
      "Holds a rod cut to the same thickness."
     ],
     [
      "x",
      "spy",
      6.6,
      3.5,
      "Wrong rod",
      "Three letters fit around this one, so nothing lines up."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "r",
        "k": "open",
        "l": "HELP ME"
       }
      ],
      "Wrap and write",
      "The strip is wound tight and the message is written along the rod."
     ],
     [
      [
       {
        "f": "r",
        "t": "p",
        "k": "lock",
        "l": "HENTE"
       }
      ],
      "Unwind",
      "Off the rod, neighbours are split apart. The letters are all still there."
     ],
     [
      [
       {
        "f": "p",
        "t": "g",
        "k": "lock",
        "l": "HENTE"
       },
       {
        "f": "g"
       }
      ],
      "Same rod",
      "Wrapped at the same thickness, the rows line up and the message returns."
     ],
     [
      [
       {
        "f": "p",
        "t": "x",
        "k": "lock",
        "l": "HENTE"
       },
       {
        "f": "x"
       }
      ],
      "Wrong rod",
      "With three around in place of four, the wrong letters meet. Trying a few sizes solves it."
     ]
    ]
   },
   "intro": "Wrap a narrow strip around a stick, write across the turns, then unwind it. The letters fall into a jumble. Wrap the strip around a stick of the same thickness and the words line up again. // Greek writers link this device, the scytale (it rhymes with *Italy*), to the Spartans. Historians still argue over whether it was truly used as a cipher or simply as a message stick. The mathematics behind it is certain, and useful.",
   "obj": [
    "Encrypt with a rod of a given width",
    "Recognise a transposition cipher from its letters",
    "Break a scytale by testing sizes"
   ],
   "code": {
    "h": "Four letters around the rod",
    "t": "message: HELP ME I AM UNDER ATTACK  (20 letters)\nwrite in 4 rows of 5:\n  H E L P M\n  E I A M U\n  N D E R A\n  T T A C K\nread down columns: HENTEIDTLAEAPMRCMUAK"
   },
   "demo": {
    "h": "Make a scytale",
    "s": [
     "Cut a paper strip about 1 cm wide and 30 cm long",
     "Wind it round a pencil so the edges touch, and tape both ends",
     "Write a message along the pencil, turning it after each line",
     "Unwind the strip and give it to a friend with three objects: a pencil, a marker and a glue stick",
     "Ask which object restores the message"
    ]
   },
   "apps": [
    "Interleaving in mobile radio spreads neighbouring bits apart so a burst of noise damages many words slightly",
    "ShiftRows in AES moves bytes sideways for a similar mixing purpose",
    "Puzzle designers still use route and grid ciphers"
   ],
   "summary": "The scytale mixes letters by position. Its key is one small number, so testing a few grid sizes breaks it, yet the idea of moving data around lives on in modern ciphers.",
   "take": [
    "Substitution changes letters and transposition moves them",
    "Letter counts reveal which one was used",
    "Rearranging alone is weak but useful in combination"
   ],
   "reading": [
    "Plutarch, Life of Lysander, section 19",
    "Thomas Kelly, The Myth of the Skytale, Cryptologia, 1998",
    "The Codebreakers by David Kahn, chapter 2"
   ],
   "words": 874,
   "mins": 11
  },
  {
   "n": 6,
   "title": "Frequency Analysis",
   "desc": "How counting letters breaks ciphers that would take longer than the universe to brute force.",
   "keys": "frequency, Al-Kindi, letter count, English, ETAOIN, index of coincidence",
   "lab": null,
   "related": [
    11,
    7,
    9
   ],
   "sections": [
    {
     "h": "The idea from Baghdad",
     "t": "In the ninth century Al-Kindi wrote a manuscript explaining how to break ciphers. Take a long sample of the same language, count each letter, then count the symbols in the secret text and match the two lists in order. It is the oldest surviving description of cryptanalysis."
    },
    {
     "h": "Beyond single letters",
     "t": "Order alone rarely matches perfectly, so analysts add clues. TH, HE, IN and ER are the commonest pairs in English. THE is the commonest three-letter group. A one-letter word is almost always A or I. Doubled letters are often LL, SS, EE or OO. Each correct guess makes the next one easier."
    },
    {
     "h": "Defences",
     "t": "To resist counting, a cipher must flatten the graph. One route gives common letters several symbols, called **homophones**. Another uses many alphabets in turn, as Vigenère does. Modern ciphers go further: their output is indistinguishable from random bytes, so every value appears about equally often and there is nothing to count."
    }
   ],
   "history": [
    {
     "y": "9th century",
     "t": "Al-Kindi explains frequency analysis in a treatise on deciphering messages."
    },
    {
     "y": "1586",
     "t": "Thomas Phelippes uses letter counts and context to read the Babington plot letters."
    },
    {
     "y": "1843",
     "t": "Poe's story The Gold-Bug makes the method popular with general readers."
    },
    {
     "y": "1922",
     "t": "William Friedman publishes the index of coincidence, which puts numbers on the idea."
    }
   ],
   "terms": [
    {
     "t": "Frequency analysis",
     "d": "Breaking a cipher by comparing how often symbols appear with a known language."
    },
    {
     "t": "Digraph",
     "d": "A pair of neighbouring letters, such as TH."
    },
    {
     "t": "Homophone",
     "d": "One of several symbols that all stand for the same letter."
    },
    {
     "t": "Index of coincidence",
     "d": "The chance that two letters picked from a text are the same."
    }
   ],
   "check": [
    {
     "q": "Why does a longer ciphertext make the attack easier?",
     "a": "Small samples wander from the average. With more letters, the counts settle near the true frequencies."
    },
    {
     "q": "What would the graph for a good modern cipher look like?",
     "a": "Flat. Every byte value would appear about equally often."
    }
   ],
   "quiz": [
    {
     "q": "What is the commonest letter in ordinary English?",
     "a": "E",
     "w": [
      "T",
      "A",
      "S"
     ],
     "why": "E is about 12.7% of letters, well ahead of T at about 9%."
    },
    {
     "q": "Who wrote the oldest known description of frequency analysis?",
     "a": "Al-Kindi",
     "w": [
      "Julius Caesar",
      "Blaise de Vigenère",
      "Auguste Kerckhoffs"
     ],
     "why": "He worked in Baghdad in the ninth century."
    },
    {
     "q": "A single-letter word in a substitution cipher most likely stands for",
     "a": "A or I",
     "w": [
      "E or T",
      "S or N",
      "Z or Q"
     ],
     "why": "They are the only common one-letter words in English."
    },
    {
     "q": "Why does a huge key space not save simple substitution?",
     "a": "The language pattern survives, so keys need not be tried one by one",
     "w": [
      "The person who receives it must also know the key, so it can be asked for",
      "Computers can test all the keys",
      "The key travels with the message"
     ],
     "why": "The attack skips the search completely."
    },
    {
     "q": "How do homophones resist the attack?",
     "a": "They share a common letter among several symbols",
     "w": [
      "They swap every pair of neighbouring letters",
      "They reverse words",
      "They add a second key"
     ],
     "why": "Splitting E among many symbols flattens the graph."
    }
   ],
   "practice": [
    {
     "q": "A long text has Q at 12.9%, X at 9.1% and the group XBQ is the commonest triple. What do Q, X and B stand for?",
     "a": "XBQ is probably THE, so X is T, B is H and Q is E. The single-letter counts agree."
    },
    {
     "q": "Why might this fail on the tongue twister Peter Piper picked a peck?",
     "a": "The sample is short and P is unnaturally common, so the counts do not follow normal English."
    }
   ],
   "scene": {
    "n": [
     [
      "c",
      "doc",
      0.6,
      0,
      "Secret text",
      "Every E has become Q, every T has become X."
     ],
     [
      "k",
      "chart",
      5,
      0,
      "Letter count",
      "Tallies how often each symbol appears."
     ],
     [
      "l",
      "book",
      5,
      2.6,
      "English sample",
      "A long ordinary text that shows normal frequencies."
     ],
     [
      "a",
      "woman",
      9.4,
      0,
      "Analyst",
      "Matches the two graphs and tests guesses."
     ],
     [
      "m",
      "letter",
      9.4,
      2.6,
      "Message",
      "Appears bit by bit as guesses are confirmed."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c",
        "t": "k",
        "k": "open",
        "l": "Q X B L"
       }
      ],
      "Count",
      "Tally the symbols. Q appears 127 times in 1,000 letters."
     ],
     [
      [
       {
        "f": "l",
        "t": "k",
        "k": "open",
        "l": "E T A O"
       }
      ],
      "Compare",
      "In ordinary English, E appears about 127 times in 1,000. The tall bars line up."
     ],
     [
      [
       {
        "f": "k",
        "t": "a",
        "k": "open",
        "l": "Q is E?"
       }
      ],
      "Guess and test",
      "XBQ appears often. If Q is E, then XBQ is probably THE."
     ],
     [
      [
       {
        "f": "a",
        "t": "m",
        "k": "open",
        "l": "THE"
       }
      ],
      "The rest follows",
      "Three known letters open new words. Each guess gives the next, and the text unravels."
     ]
    ]
   },
   "intro": "A substitution cipher that swaps letters freely has about 4 × 10²⁶ keys. Checking a billion a second would take over ten billion years. A patient reader with a pencil can break it in an afternoon. // The reason is that language is lopsided. In English, E makes up about 12.7% of letters and Z about 0.07%. Swap E for any symbol and that symbol is still the commonest on the page.",
   "obj": [
    "Count and compare letter frequencies",
    "Use common pairs and short words as clues",
    "Explain why large key spaces can still be weak"
   ],
   "code": {
    "h": "Count letters in JavaScript",
    "t": "const count = text => {\n  const n = {};\n  for (const c of text.toUpperCase().replace(/[^A-Z]/g, \"\"))\n    n[c] = (n[c] || 0) + 1;\n  return Object.entries(n).sort((a, b) => b[1] - a[1]);\n};\n// Long English text usually begins: E T A O I N S H R"
   },
   "demo": {
    "h": "Take a letter census",
    "s": [
     "Choose any paragraph of about 200 words",
     "Tally each letter on squared paper",
     "Draw a bar for each letter and mark the three tallest",
     "Repeat with a text message conversation and compare",
     "Note which letters move, and suggest why"
    ]
   },
   "apps": [
    "Historians use it to read enciphered diaries and diplomatic letters",
    "Language detectors recognise a language from its letter statistics",
    "Data compression gives short codes to common letters for the same reason"
   ],
   "summary": "Languages use letters unevenly, and any cipher that always replaces one letter with the same symbol keeps that pattern. Counting reveals it, whatever the number of keys.",
   "take": [
    "Key count is not the same as strength",
    "Patterns in the plaintext leak through weak ciphers",
    "Good ciphertext looks random"
   ],
   "reading": [
    "The Code Book by Simon Singh, chapter 1",
    "Ibrahim Al-Kadi, The Origins of Cryptology: The Arab Contributions, Cryptologia, 1992",
    "Edgar Allan Poe, The Gold-Bug"
   ],
   "words": 883,
   "mins": 11
  },
  {
   "n": 7,
   "title": "The Vigenère Cipher",
   "desc": "A keyword gives each letter its own shift, and defeats simple counting for 300 years.",
   "keys": "polyalphabetic, Bellaso, Kasiski, Babbage, keyword, tabula recta",
   "lab": "vigenere",
   "related": [
    6,
    13,
    8
   ],
   "sections": [
    {
     "h": "How the keyword works",
     "t": "Write the keyword again and again above the message. Each keyword letter is a shift: A = 0, B = 1, up to Z = 25. With the key LEMON, the first letter shifts by 11, the second by 4, the third by 12, then 14, 13 and back to 11. ATTACK AT DAWN becomes LXFOPV EF RNHR."
    },
    {
     "h": "Why counting fails",
     "t": "The two T's in ATTACK become X and F, because they fall under different key letters. One plaintext letter spreads over several ciphertext letters, so the tall E bar melts. A cipher that uses several alphabets is called **polyalphabetic**."
    },
    {
     "h": "How it was broken",
     "t": "The keyword repeats, and that is the crack. If THE appears twice above the same key letters, it encrypts to the same three letters. Measure the distances between repeats: they are multiples of the key length. Once you know the length is 5, take every fifth letter. Each of the five groups is a plain Caesar cipher, which counting breaks. Charles Babbage worked this out in the 1850s, and Friedrich Kasiski published it in 1863."
    }
   ],
   "history": [
    {
     "y": "1553",
     "t": "Giovan Battista Bellaso publishes a cipher with a repeating keyword."
    },
    {
     "y": "1586",
     "t": "Blaise de Vigenère describes a stronger autokey version."
    },
    {
     "y": "1854",
     "t": "Babbage solves a Vigenère challenge but does not publish his method."
    },
    {
     "y": "1863",
     "t": "Kasiski publishes the attack based on repeated groups."
    }
   ],
   "terms": [
    {
     "t": "Polyalphabetic cipher",
     "d": "A cipher that uses more than one substitution alphabet."
    },
    {
     "t": "Keyword",
     "d": "A short word whose letters supply a repeating set of shifts."
    },
    {
     "t": "Kasiski examination",
     "d": "Finding key length from the distances between repeated groups."
    },
    {
     "t": "Tabula recta",
     "d": "A 26 by 26 table holding all the shifted alphabets."
    }
   ],
   "check": [
    {
     "q": "What happens if the keyword is a single letter?",
     "a": "It becomes a Caesar cipher, since every letter gets the same shift."
    },
    {
     "q": "What if the key is random, as long as the message, and used once?",
     "a": "It becomes a one-time pad, which cannot be broken."
    }
   ],
   "quiz": [
    {
     "q": "In Vigenère, key letter C means a shift of",
     "a": "2",
     "w": [
      "3",
      "4",
      "26"
     ],
     "why": "Counting starts at A = 0, so C is 2."
    },
    {
     "q": "Why does simple frequency analysis fail?",
     "a": "The same plaintext letter becomes different ciphertext letters",
     "w": [
      "The message is shortened",
      "The commonest letters are removed before the text is encrypted",
      "Letters are reordered"
     ],
     "why": "Each position uses a different alphabet."
    },
    {
     "q": "Repeated groups occur at distances 15, 25 and 40. What is a likely key length?",
     "a": "5",
     "w": [
      "4",
      "6",
      "8"
     ],
     "why": "Five divides all three distances."
    },
    {
     "q": "Who first published this repeating-key cipher?",
     "a": "Bellaso",
     "w": [
      "Vigenère",
      "Kasiski",
      "Babbage"
     ],
     "why": "Bellaso printed it in 1553. The name came later by mistake."
    },
    {
     "q": "After finding a key length of 6, what do you do?",
     "a": "Treat every sixth letter as a Caesar cipher",
     "w": [
      "Try 6 shifts on the whole text",
      "Reverse the text six times",
      "Reverse each block of six letters and count again"
     ],
     "why": "Letters under the same key letter share one shift."
    }
   ],
   "practice": [
    {
     "q": "Encrypt HELLO with the key BAD.",
     "a": "Shifts 1, 0, 3, 1, 0 give IEOMO."
    },
    {
     "q": "Decrypt WENC with the key KEY.",
     "a": "Shifts 10, 4, 24, 10. W back 10 is M, E back 4 is A, N back 24 is P, C back 10 is S. The word is MAPS."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "letter",
      0.6,
      0,
      "ATTACK",
      "The message, with two T's side by side."
     ],
     [
      "k",
      "key",
      3.6,
      2,
      "LEMON",
      "Repeats above the message and supplies shifts 11, 4, 12, 14, 13."
     ],
     [
      "m",
      "gear",
      5.6,
      0,
      "Shifter",
      "Uses a different alphabet for each position."
     ],
     [
      "c",
      "doc",
      9.8,
      0,
      "LXFOPV",
      "The two T's became X and F."
     ],
     [
      "b",
      "person",
      7.6,
      3.4,
      "Kasiski",
      "Hunts for repeated groups and measures the gaps."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "m",
        "k": "open",
        "l": "ATTACK"
       },
       {
        "f": "k",
        "t": "m",
        "k": "key",
        "l": "L E M O N"
       }
      ],
      "A shift for each letter",
      "A moves by L (11), T by E (4), T by M (12)."
     ],
     [
      [
       {
        "f": "m",
        "t": "c",
        "k": "lock",
        "l": "LXFOPV"
       }
      ],
      "Counting fails",
      "Two equal letters came out different. The tall bars of the frequency graph sink."
     ],
     [
      [
       {
        "f": "c",
        "t": "b",
        "k": "open",
        "l": "repeats"
       }
      ],
      "Look for echoes",
      "In a long text the same word sometimes falls under the same part of the keyword and encrypts identically."
     ],
     [
      [
       {
        "f": "b",
        "t": "k",
        "k": "bad",
        "l": "length 5"
       }
      ],
      "The key length falls",
      "Gaps of 15, 25 and 40 share the factor 5. Now it is just five Caesar ciphers."
     ]
    ]
   },
   "intro": "If one shifted alphabet is easy to count, use several and change between them after every letter. That single idea resisted ordinary analysts so well that it earned the name *le chiffre indéchiffrable*, the indecipherable cipher. // It is named after Blaise de Vigenère, but Giovan Battista Bellaso published this version first, in 1553.",
   "obj": [
    "Encrypt with a repeating keyword",
    "Explain why letter counts flatten",
    "Find a keyword's length from repeats"
   ],
   "code": {
    "h": "Working for the key LEMON",
    "t": "message  A  T  T  A  C  K  A  T  D  A  W  N\nkey      L  E  M  O  N  L  E  M  O  N  L  E\nshift   11  4 12 14 13 11  4 12 14 13 11  4\nresult   L  X  F  O  P  V  E  F  R  N  H  R"
   },
   "demo": {
    "h": "See repeats leak the key length",
    "s": [
     "Open the lab and set the keyword to KEY",
     "Type THE CAT AND THE DOG AND THE COW",
     "Look in the result for groups of three letters that appear more than once",
     "Count the letters from the start of one to the start of the next",
     "Check whether the distance divides by 3, the length of KEY"
    ]
   },
   "apps": [
    "Confederate messages in the American Civil War used it and were read by the Union",
    "Weak software that XORs data with a short repeating key fails in the same way",
    "It is a classic puzzle in capture-the-flag contests"
   ],
   "summary": "A repeating keyword spreads each letter across several alphabets and hides its frequency. The repetition is also the flaw, because it splits the text into a few Caesar ciphers.",
   "take": [
    "Many alphabets beat one",
    "Any repetition in a key can be measured",
    "Key length matters more than a clever key word"
   ],
   "reading": [
    "The Code Book by Simon Singh, chapter 2",
    "Friedrich Kasiski, Die Geheimschriften und die Dechiffrir-Kunst, 1863",
    "Cryptanalysis by Helen Fouché Gaines"
   ],
   "words": 865,
   "mins": 11
  },
  {
   "n": 8,
   "title": "The Enigma Machine",
   "desc": "Rotors, a reflector and a plugboard: mechanical encryption and how it was beaten.",
   "keys": "Enigma, rotor, Bletchley Park, Turing, bombe, Rejewski, plugboard",
   "lab": null,
   "related": [
    9,
    10,
    20
   ],
   "sections": [
    {
     "h": "The path of the current",
     "t": "A key press sends current through the **plugboard**, which swaps pairs of letters. It passes through three **rotors**, each a scrambled wiring of 26 contacts, hits a **reflector**, and returns through the rotors by another route to light a lamp. The right rotor steps with every key press and nudges its neighbours, like an odometer."
    },
    {
     "h": "The size of the lock",
     "t": "Choosing 3 of 5 rotors in order gives 60 arrangements. Their starting positions give 26³ = 17,576. Ten plugboard cables add about 150 million million settings. Together that is roughly 1.6 × 10²⁰ daily keys, far beyond trying them all by hand. The plugboard supplies most of that number."
    },
    {
     "h": "The cracks",
     "t": "The reflector makes the machine easy to use, since the same settings encrypt and decrypt. It also means **no letter can ever encrypt to itself**. If analysts guessed that a message held the word WETTERVORHERSAGE (weather forecast), they could slide that guess, called a **crib**, along the ciphertext and reject any place where letters matched. Lazy operators and repeated phrases supplied the cribs."
    }
   ],
   "history": [
    {
     "y": "1918",
     "t": "Arthur Scherbius applies for a patent on a rotor cipher machine."
    },
    {
     "y": "1932",
     "t": "Marian Rejewski works out the military rotor wiring with mathematics."
    },
    {
     "y": "1940",
     "t": "The first bombe, designed by Turing with later help from Welchman, runs at Bletchley Park."
    },
    {
     "y": "1974",
     "t": "The Ultra Secret reveals the wartime codebreaking to the public."
    }
   ],
   "terms": [
    {
     "t": "Rotor",
     "d": "A wired wheel that substitutes letters and turns as the machine is used."
    },
    {
     "t": "Reflector",
     "d": "The part that sends current back through the rotors, making encryption reversible."
    },
    {
     "t": "Plugboard",
     "d": "Cables that swap pairs of letters before and after the rotors."
    },
    {
     "t": "Crib",
     "d": "A piece of plaintext that an analyst guesses is in the message."
    }
   ],
   "check": [
    {
     "q": "Why does typing the same letter twice usually light different lamps?",
     "a": "The right rotor steps before each letter, so the wiring path changes."
    },
    {
     "q": "Which part created most of the key space?",
     "a": "The plugboard, with about 150 million million settings."
    }
   ],
   "quiz": [
    {
     "q": "Which letter can an Enigma never output when you press K?",
     "a": "K",
     "w": [
      "A",
      "Z",
      "E"
     ],
     "why": "The reflector prevents any letter from mapping to itself."
    },
    {
     "q": "What did Marian Rejewski achieve in 1932?",
     "a": "He deduced the wiring of the military rotors",
     "w": [
      "He built the first computer",
      "He captured a working machine from a submarine",
      "He invented the plugboard"
     ],
     "why": "He used permutation theory and some spy material."
    },
    {
     "q": "What is a crib?",
     "a": "Guessed plaintext",
     "w": [
      "A spare rotor",
      "A stolen key sheet",
      "A type of radio"
     ],
     "why": "Likely words such as a weather report gave a starting point."
    },
    {
     "q": "What advantage did the reflector give operators?",
     "a": "The same settings both encrypt and decrypt",
     "w": [
      "It doubled typing speed",
      "It removed the need for keys",
      "The operator no longer had to change settings daily"
     ],
     "why": "The path is symmetrical, so one setup does both jobs."
    },
    {
     "q": "What was the bombe built to do?",
     "a": "Test which settings were consistent with a crib",
     "w": [
      "Type out decrypted messages for the translators",
      "Jam radio signals",
      "Generate random letters"
     ],
     "why": "It ruled out settings that led to contradictions."
    }
   ],
   "practice": [
    {
     "q": "With 3 rotors available and all 3 used, how many rotor orders exist?",
     "a": "3 × 2 × 1 = 6."
    },
    {
     "q": "Explain in two sentences why a machine with 10²⁰ keys could still be read.",
     "a": "Analysts did not search all the keys. They used guessed words and the no-self rule to eliminate most settings at once."
    }
   ],
   "scene": {
    "n": [
     [
      "o",
      "person",
      0.4,
      0,
      "Operator",
      "Sets the day's key, then types the message."
     ],
     [
      "p",
      "list",
      3.4,
      1.7,
      "Plugboard",
      "Ten cables swap twenty letters."
     ],
     [
      "r",
      "wheel",
      6.6,
      0,
      "Three rotors",
      "Scrambled wiring that steps with each key press."
     ],
     [
      "f",
      "gear",
      10,
      1.7,
      "Reflector",
      "Turns the current round and sends it back."
     ],
     [
      "c",
      "woman",
      3.4,
      3.6,
      "Codebreaker",
      "Slides a guessed word along the ciphertext."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "o",
        "t": "p",
        "k": "open",
        "l": "K"
       },
       {
        "f": "p",
        "t": "r",
        "k": "open",
        "l": "T"
       }
      ],
      "In through the wheels",
      "K is swapped to T by the plugboard, then passes three rotors."
     ],
     [
      [
       {
        "f": "r",
        "t": "f",
        "k": "open",
        "l": "W"
       },
       {
        "f": "f",
        "t": "r",
        "k": "open",
        "l": "B"
       }
      ],
      "Out and back",
      "The reflector returns the current by a different path. It can never come out where it went in."
     ],
     [
      [
       {
        "f": "r",
        "t": "p",
        "k": "open",
        "l": "B"
       },
       {
        "f": "p",
        "t": "o",
        "k": "open",
        "l": "S"
       }
      ],
      "A lamp lights",
      "S glows. Press K again and the right rotor has moved, so another letter lights."
     ],
     [
      [
       {
        "f": "c",
        "t": "r",
        "k": "bad",
        "l": "WETTER?"
       }
      ],
      "The crib",
      "Any position where a guessed letter equals the ciphertext letter is impossible. Thousands of settings vanish at once."
     ]
    ]
   },
   "intro": "Press a key on an Enigma and a lamp lights under a different letter. Press the same key again and another lamp lights. Inside, wired wheels have turned and built a new alphabet for every keystroke. // German forces trusted it with their most serious traffic. Polish and then British codebreakers read a great deal of it. The machine's strengths and its one odd weakness are both worth understanding.",
   "obj": [
    "Follow the current through an Enigma",
    "Estimate its key space",
    "Explain the no-self-encryption flaw"
   ],
   "code": {
    "h": "Counting the daily settings",
    "t": "rotor order     5 x 4 x 3            =                 60\nrotor starts    26 x 26 x 26         =             17,576\nplugboard       10 cables            = 150,738,274,937,250\ntotal                                ~ 1.59 x 10^20\nThat is about 67 bits, less than a modern 128-bit key."
   },
   "demo": {
    "h": "Use the self-encryption flaw",
    "s": [
     "Take the ciphertext QFZWRWIVTYRES and the guess WETTER",
     "Write the guess under the first six letters",
     "Look for any column where both letters are the same",
     "If you find one, that position is impossible, so slide the guess one place right",
     "Record every position that survives"
    ]
   },
   "apps": [
    "Museums and simulators use Enigma to teach machine ciphers",
    "The bombe shows how a guess at the content can beat a huge key space",
    "Its operator errors are still used in security training"
   ],
   "summary": "Enigma produced a new alphabet for every letter through moving rotors and a plugboard. Its key space was large, but a structural flaw, careless use and brilliant mathematics opened it.",
   "take": [
    "A large key space does not repair a structural flaw",
    "Guessable content helps attackers",
    "Polish work came first and made later success possible"
   ],
   "reading": [
    "The Hut Six Story by Gordon Welchman",
    "Alan Turing: The Enigma by Andrew Hodges",
    "Marian Rejewski, How Polish Mathematicians Deciphered the Enigma, 1981"
   ],
   "words": 866,
   "mins": 11
  },
  {
   "n": 9,
   "title": "Codebreaking",
   "desc": "The craft of cryptanalysis: evidence, guesses and the attacker's four starting points.",
   "keys": "cryptanalysis, known plaintext, chosen plaintext, Linear B, Friedman, Bletchley",
   "lab": null,
   "related": [
    6,
    8,
    20
   ],
   "sections": [
    {
     "h": "Code or cipher?",
     "t": "A **code** replaces whole words or ideas: 4417 might mean *send reinforcements*. A **cipher** works on letters or bits by rule. Codes need a codebook, and a captured book ends the secrecy. Ciphers need only a key. Many wartime systems used both, encoding first and then enciphering the numbers."
    },
    {
     "h": "What does the attacker have?",
     "t": "Analysts grade attacks by what the attacker holds. *Ciphertext only* is the hardest case. *Known plaintext* means some matching pairs are available. *Chosen plaintext* means the attacker can have messages of their choice encrypted. *Chosen ciphertext* adds the power to request decryptions. A modern cipher must survive even the strongest of these."
    },
    {
     "h": "A working method",
     "t": "Start by describing the text: length, symbols, repeats, letter counts. Decide which family it belongs to. Find a weak point such as a likely word, a repeated opening or a careless habit. Form a guess, work out what else must be true, and look for a contradiction. In 1942 American analysts suspected that AF meant Midway. They had the base send an uncoded report of a water shortage, then read a Japanese message saying AF was short of water."
    }
   ],
   "history": [
    {
     "y": "1917",
     "t": "British Room 40 deciphers the Zimmermann Telegram, helping to bring the USA into the war."
    },
    {
     "y": "1942",
     "t": "A false water-shortage report confirms that AF means Midway."
    },
    {
     "y": "1949",
     "t": "Claude Shannon publishes a mathematical theory of secrecy."
    },
    {
     "y": "1952",
     "t": "Michael Ventris deciphers Linear B, building on Alice Kober's careful tables."
    }
   ],
   "terms": [
    {
     "t": "Cryptanalysis",
     "d": "The study of breaking ciphers without the key."
    },
    {
     "t": "Code",
     "d": "A system that replaces whole words or phrases using a codebook."
    },
    {
     "t": "Known-plaintext attack",
     "d": "An attack using matching pairs of message and ciphertext."
    },
    {
     "t": "Chosen-plaintext attack",
     "d": "An attack in which the attacker picks messages to be encrypted."
    }
   ],
   "check": [
    {
     "q": "Why assume the attacker can choose plaintexts?",
     "a": "In real systems they often can, for example by sending an email that the victim's software then encrypts."
    },
    {
     "q": "What makes a guess useful?",
     "a": "It must lead to predictions that can turn out false."
    }
   ],
   "quiz": [
    {
     "q": "Replacing the word ATTACK with 7731 from a book is an example of",
     "a": "a code",
     "w": [
      "a cipher",
      "a hash",
      "a transposition"
     ],
     "why": "Whole words were replaced by means of a codebook."
    },
    {
     "q": "Which situation is hardest for the attacker?",
     "a": "Ciphertext only",
     "w": [
      "Known plaintext",
      "Chosen plaintext",
      "Chosen ciphertext"
     ],
     "why": "The attacker has nothing but scrambled text."
    },
    {
     "q": "How did analysts confirm that AF meant Midway?",
     "a": "They planted a false report and watched for it",
     "w": [
      "They captured a codebook",
      "They asked a prisoner",
      "They compared the word lengths with older telegrams"
     ],
     "why": "The planted water shortage came back in a decrypted message."
    },
    {
     "q": "Flat letter counts suggest",
     "a": "several alphabets or a modern cipher",
     "w": [
      "a Caesar shift",
      "a message that has only been rearranged",
      "plain English"
     ],
     "why": "Single-alphabet and transposition ciphers keep the peaks of the language."
    },
    {
     "q": "Whose tables prepared the way for reading Linear B?",
     "a": "Alice Kober",
     "w": [
      "William Friedman",
      "Mary Somerville",
      "Joan Clarke"
     ],
     "why": "Kober recorded patterns of word endings. Ventris built on them."
    }
   ],
   "practice": [
    {
     "q": "Decrypt LZW HDSF, starting from the guess that the first word is THE.",
     "a": "T to L is a shift of 18, and H to Z and E to W agree. Moving back 18 gives THE PLAN."
    },
    {
     "q": "Classify: an attacker owns an old letter and its encrypted copy.",
     "a": "A known-plaintext attack."
    }
   ],
   "scene": {
    "n": [
     [
      "e",
      "doc",
      0.4,
      0,
      "Intercept",
      "Raw evidence: 180 letters."
     ],
     [
      "c",
      "chart",
      3.6,
      1.7,
      "Measure",
      "Length, counts and repeats."
     ],
     [
      "g",
      "dice",
      6.8,
      0,
      "Guess",
      "A likely word or cipher type."
     ],
     [
      "t",
      "scale",
      6.8,
      3.2,
      "Test",
      "Looks for a contradiction."
     ],
     [
      "r",
      "open",
      10,
      1.7,
      "Solved",
      "Every part of the text now makes sense."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "e",
        "t": "c",
        "k": "open",
        "l": "180 letters"
       }
      ],
      "Describe first",
      "No guessing yet. Count letters, list repeats, note anything odd."
     ],
     [
      [
       {
        "f": "c",
        "t": "g",
        "k": "open",
        "l": "peaked"
       }
      ],
      "Pick a family",
      "A peaked graph on the wrong letters points to a single substitution alphabet."
     ],
     [
      [
       {
        "f": "g",
        "t": "t",
        "k": "open",
        "l": "THE?"
       },
       {
        "f": "t",
        "t": "g",
        "k": "bad",
        "l": "no"
       }
      ],
      "Guess, then attack the guess",
      "If the first word is THE, other letters follow. A nonsense word means go back."
     ],
     [
      [
       {
        "f": "g",
        "t": "t",
        "k": "open",
        "l": "THE?"
       },
       {
        "f": "t",
        "t": "r",
        "k": "open",
        "l": "yes"
       }
      ],
      "Accept only full sense",
      "When every word reads, the solution stands."
     ]
    ]
   },
   "intro": "A codebreaker works like a detective. There is a body of evidence, a set of likely stories and a habit of testing each story until it fails. Talent helps, but method does most of the work. // The same method now protects us. Every cipher you use today was attacked for years by people trying to break it, and earned trust by surviving.",
   "obj": [
    "Describe the attacker models used in analysis",
    "Follow a sound codebreaking procedure",
    "Tell a code from a cipher"
   ],
   "code": {
    "h": "First look at an unknown text",
    "t": "1. Length and alphabet:  180 letters, A-Z only\n2. Letter counts:        flat -> several alphabets; peaked -> one alphabet\n3. Peaks on E, T, A?     yes -> transposition; no -> substitution\n4. Repeated groups?      measure gaps -> key length\n5. Likely words:         names, dates, greetings"
   },
   "demo": {
    "h": "Solve a tiny cipher",
    "s": [
     "Read the text YMJ HFY NX MNIIJS",
     "Notice the three-letter first word and guess that it is THE",
     "Work out the shift from Y to T: five back",
     "Apply it to the rest",
     "Confirm that every word makes sense before you accept it"
    ]
   },
   "apps": [
    "Security researchers publish attacks so weak ciphers are retired",
    "Forensic teams examine seized encrypted files",
    "Scholars read lost scripts with the same tools"
   ],
   "summary": "Codebreaking combines measurement, educated guesses and strict testing. Modern design assumes strong attackers and trusts only ciphers that have withstood public attack.",
   "take": [
    "Describe the evidence before guessing",
    "Rank attacks by what the attacker holds",
    "Human habits are often the weakest point"
   ],
   "reading": [
    "The Woman Who Smashed Codes by Jason Fagone",
    "The Riddle of the Labyrinth by Margalit Fox, on Linear B",
    "Claude Shannon, Communication Theory of Secrecy Systems, 1949"
   ],
   "words": 804,
   "mins": 10
  },
  {
   "n": 10,
   "title": "Evolution of Cryptography",
   "desc": "From secret methods to public standards: the shifts that made today's internet possible.",
   "keys": "history, Shannon, DES, public key, AES, modern",
   "lab": null,
   "related": [
    21,
    25,
    78
   ],
   "sections": [
    {
     "h": "From pen to machine",
     "t": "Hand ciphers are limited by human patience. Rotor machines of the 1920s to 1940s applied thousands of alphabets without tiring, and codebreakers replied with machines of their own, such as the bombe and Colossus. Electronic computing grew partly out of that contest."
    },
    {
     "h": "From craft to science",
     "t": "In 1949 Claude Shannon proved what perfect secrecy requires, and named two goals for practical ciphers. **Confusion** hides the link between key and ciphertext. **Diffusion** spreads each input bit across the output. Every block cipher you will meet, including AES, repeats those two actions in rounds."
    },
    {
     "h": "From secret to public",
     "t": "In 1977 the United States published DES as an open standard, so banks could use one shared, inspected design. A year earlier Whitfield Diffie and Martin Hellman had shown that two strangers could agree on a key in public. That solved a problem people had thought impossible, the need to meet first. Without it there would be no online shopping."
    }
   ],
   "history": [
    {
     "y": "1883",
     "t": "Kerckhoffs argues that only the key should need secrecy."
    },
    {
     "y": "1949",
     "t": "Shannon turns secrecy into mathematics."
    },
    {
     "y": "1976",
     "t": "Diffie and Hellman publish New Directions in Cryptography."
    },
    {
     "y": "2001",
     "t": "AES becomes a US federal standard after an open international contest."
    },
    {
     "y": "2024",
     "t": "NIST publishes its first three post-quantum standards."
    }
   ],
   "terms": [
    {
     "t": "Confusion",
     "d": "Making the relation between key and ciphertext hard to see."
    },
    {
     "t": "Diffusion",
     "d": "Spreading the influence of each input bit across the whole output."
    },
    {
     "t": "Open standard",
     "d": "A published design that anyone may study, test and use."
    },
    {
     "t": "Block cipher",
     "d": "A cipher that encrypts fixed-size blocks of data with a secret key."
    }
   ],
   "check": [
    {
     "q": "Why was public-key cryptography a surprise?",
     "a": "People assumed that secret communication always required a secret shared beforehand."
    },
    {
     "q": "Why has 26! not saved simple substitution?",
     "a": "Letter counts let an attacker find the key without searching for it."
    }
   ],
   "quiz": [
    {
     "q": "Who named confusion and diffusion as design goals?",
     "a": "Claude Shannon",
     "w": [
      "Alan Turing",
      "Whitfield Diffie",
      "Horst Feistel"
     ],
     "why": "They appear in his work on secrecy systems, published in 1949."
    },
    {
     "q": "What problem did Diffie and Hellman solve in 1976?",
     "a": "Agreeing a key without meeting",
     "w": [
      "Counting letters faster",
      "Building rotor machines",
      "Encrypting long messages quickly"
     ],
     "why": "Their exchange lets strangers build a shared secret in public."
    },
    {
     "q": "How was AES chosen?",
     "a": "By an open international contest",
     "w": [
      "By a secret committee",
      "By a ballot of national banks and insurers",
      "From an army cipher"
     ],
     "why": "Teams submitted designs and attacked each other's work."
    },
    {
     "q": "Which has the smallest key space?",
     "a": "Caesar shift",
     "w": [
      "DES",
      "Enigma",
      "AES-128"
     ],
     "why": "Only 25 useful keys."
    },
    {
     "q": "Why publish a cipher's design?",
     "a": "Public testing finds weaknesses early",
     "w": [
      "A published design can be patented and sold",
      "It makes the cipher faster",
      "It removes the need for keys"
     ],
     "why": "Wide review builds justified trust."
    }
   ],
   "practice": [
    {
     "q": "Put in order: AES, Vigenère, DES, Enigma, Caesar.",
     "a": "Caesar, Vigenère, Enigma, DES, AES."
    },
    {
     "q": "In one sentence each, say how confusion and diffusion would change a Caesar cipher.",
     "a": "Confusion would replace the simple shift with a tangled key-dependent rule. Diffusion would make each ciphertext letter depend on many plaintext letters."
    }
   ],
   "scene": {
    "n": [
     [
      "h",
      "rod",
      0.4,
      0,
      "Hand ciphers",
      "Limited by patience and paper."
     ],
     [
      "m",
      "wheel",
      3.6,
      1.7,
      "Machines",
      "Rotors apply thousands of alphabets."
     ],
     [
      "s",
      "chart",
      6.8,
      0,
      "Theory",
      "Shannon defines what secrecy means."
     ],
     [
      "p",
      "key",
      6.8,
      3.2,
      "Public keys",
      "Strangers can agree on a secret."
     ],
     [
      "w",
      "globe",
      10,
      1.7,
      "Everyone",
      "Phones, banks and web pages."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "h",
        "t": "m",
        "k": "open",
        "l": "automate"
       }
      ],
      "Pen to machine",
      "The work of a day fits into a second, for both sides."
     ],
     [
      [
       {
        "f": "m",
        "t": "s",
        "k": "open",
        "l": "measure"
       }
      ],
      "Craft to science",
      "Shannon asks what can be proved, and names confusion and diffusion."
     ],
     [
      [
       {
        "f": "s",
        "t": "p",
        "k": "open",
        "l": "1976"
       }
      ],
      "The surprise",
      "Diffie and Hellman remove the need to meet beforehand."
     ],
     [
      [
       {
        "f": "p",
        "t": "w",
        "k": "lock",
        "l": "HTTPS"
       }
      ],
      "In every pocket",
      "Open standards and public keys carry encryption to billions of people."
     ]
    ]
   },
   "intro": "For three thousand years cryptography belonged to soldiers and diplomats. In a single generation it moved to everyone. The phone in your pocket performs more encryption in a second than a wartime ministry did in a year. // Four turning points explain how that happened: a principle, a machine, a theory and a surprise.",
   "obj": [
    "Order the main turning points",
    "Explain what changed at each one",
    "Say why open standards replaced secret methods"
   ],
   "code": {
    "h": "Key sizes across time",
    "t": "Caesar shift           25 keys          about  5 bits\nSimple substitution    26!              about 88 bits (still weak)\nEnigma, daily key      1.6 x 10^20      about 67 bits\nDES, 1977              2^56             56 bits\nAES, 2001              2^128 or more    128 to 256 bits"
   },
   "demo": {
    "h": "Build your own timeline",
    "s": [
     "Open the Timeline page from the menu",
     "Choose the era 1960 to 1999",
     "Pick five events you think mattered most",
     "Write one line for each on who could use encryption afterwards who could not before",
     "Compare your five with the turning points in this chapter"
    ]
   },
   "apps": [
    "Open contests now choose standards for hashing and quantum-safe encryption",
    "Banking networks moved from DES to AES over many years",
    "Messaging apps publish their protocols for review"
   ],
   "summary": "Cryptography moved from hidden tricks to published mathematics. Machines, Shannon's theory, open standards and public-key methods each widened who could communicate privately.",
   "take": [
    "Principles outlast particular ciphers",
    "Open review replaced secrecy of method",
    "Public keys let strangers communicate safely"
   ],
   "reading": [
    "The Code Book by Simon Singh",
    "Crypto by Steven Levy",
    "Diffie and Hellman, New Directions in Cryptography, 1976"
   ],
   "words": 730,
   "mins": 10
  }
 ],
 "title": "Foundations of Secrets & Cryptography",
 "level": "Beginner",
 "desc": "How people hid messages before computers, how those systems broke, and what each failure taught.",
 "objectives": [
  "Trace secret writing from antiquity to the Enigma",
  "Encrypt and decrypt with classical ciphers by hand",
  "Explain why language patterns betray weak ciphers"
 ],
 "prereq": [
  "Comfort with the English alphabet",
  "Simple addition and remainders",
  "No programming needed"
 ],
 "outcomes": [
  "Encode and break a Caesar cipher without help",
  "Tell hiding a message apart from scrambling it",
  "Describe how the Vigenère cipher and Enigma were defeated"
 ]
});
