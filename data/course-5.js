K.courses.push({
 "id": 5,
 "chapters": [
  {
   "n": 41,
   "title": "Password Security",
   "desc": "Strong password principles based on how passwords are really guessed.",
   "keys": "password, passphrase, credential stuffing, length, NIST, entropy",
   "lab": "password",
   "related": [
    42,
    50,
    19
   ],
   "sections": [
    {
     "h": "How passwords fall",
     "t": "In **credential stuffing**, leaked pairs of email and password are tried elsewhere. In **password spraying**, a few very common passwords are tried on many accounts, which avoids lockouts. In **offline cracking**, thieves with a stolen database guess billions of times a second on their own machines. Phishing needs no guessing at all, because the user types the password in."
    },
    {
     "h": "Why length wins",
     "t": "Each random character from the 94 on a keyboard adds about 6.6 bits. Eight random characters give 52 bits and sixteen give 105. People do not choose at random, though. `Summer@2026` meets most rules and is among the first patterns tried. Five or six words chosen by dice from a long list are both stronger and easier to remember, at about 12.9 bits a word."
    },
    {
     "h": "What current guidance says",
     "t": "NIST's guidelines tell sites to allow long passwords, check them against lists of breached ones, drop rules that demand particular symbols, and stop forcing regular changes unless there is evidence of a leak. Forced changes led people to add a number at the end. For you the rule is one unique password for each account, kept in a manager."
    }
   ],
   "history": [
    {
     "y": "1961",
     "t": "MIT's time-sharing system gives users passwords, among the first in computing."
    },
    {
     "y": "2009",
     "t": "The RockYou breach exposes 32 million plain passwords and becomes the standard guessing list."
    },
    {
     "y": "2013",
     "t": "Have I Been Pwned opens, letting people check for breaches."
    },
    {
     "y": "2017",
     "t": "NIST drops routine password changes and composition rules from its advice."
    }
   ],
   "terms": [
    {
     "t": "Credential stuffing",
     "d": "Trying leaked logins from one site on other sites."
    },
    {
     "t": "Password spraying",
     "d": "Trying a few common passwords across many accounts."
    },
    {
     "t": "Passphrase",
     "d": "A password made of several words."
    },
    {
     "t": "Breach list",
     "d": "A collection of passwords already exposed in past leaks."
    }
   ],
   "check": [
    {
     "q": "Why did forced monthly changes make things worse?",
     "a": "People made small predictable edits, such as raising a number by one."
    },
    {
     "q": "When should you change a password?",
     "a": "When it may have leaked, when you have reused it, or when someone else has learned it."
    }
   ],
   "quiz": [
    {
     "q": "What is the biggest risk of using one password everywhere?",
     "a": "A leak at one site opens the others",
     "w": [
      "It is slow to type",
      "Sites can see each other's passwords",
      "It expires sooner"
     ],
     "why": "Credential stuffing depends on reuse."
    },
    {
     "q": "Which is strongest?",
     "a": "Six words picked by dice",
     "w": [
      "Tr0ub4dor&3",
      "Your pet's name and birth year",
      "Password@123"
     ],
     "why": "Random choice from a large list gives real entropy."
    },
    {
     "q": "Password spraying avoids lockouts by",
     "a": "trying few passwords on many accounts",
     "w": [
      "guessing very slowly on one account",
      "using long passwords",
      "stealing cookies"
     ],
     "why": "Each account sees only a few failures."
    },
    {
     "q": "What does current NIST advice say about routine changes?",
     "a": "Do not force them without evidence of a leak",
     "w": [
      "Require them only for passwords under 12 characters",
      "Every 90 days",
      "Daily for administrators"
     ],
     "why": "They encourage weak patterns."
    },
    {
     "q": "About how many bits does one word from a 7,776-word list add?",
     "a": "12.9",
     "w": [
      "6.6",
      "5",
      "77"
     ],
     "why": "It equals five rolls of a die."
    }
   ],
   "practice": [
    {
     "q": "A site limits passwords to 8 to 12 characters and bans spaces. What do you advise its owner?",
     "a": "Allow at least 64 characters including spaces, and check against breach lists. A low maximum also hints that passwords may be stored badly."
    },
    {
     "q": "How many bits do seven dice words have?",
     "a": "7 × 12.9, about 90 bits."
    }
   ],
   "scene": {
    "n": [
     [
      "b",
      "data",
      0.4,
      0,
      "Breached shop",
      "Lost 10 million logins last year."
     ],
     [
      "a",
      "spy",
      0.4,
      3.2,
      "Attacker",
      "Owns the list and a script."
     ],
     [
      "u",
      "person",
      5,
      1.6,
      "You",
      "Used one password in three places."
     ],
     [
      "m",
      "letter",
      9.6,
      0,
      "Your email",
      "The key to resetting everything else."
     ],
     [
      "g",
      "coin",
      9.6,
      3.2,
      "Your bank",
      "Has its own unique password."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "b",
        "t": "a",
        "k": "bad",
        "l": "email + password"
       }
      ],
      "One leak",
      "The shop is breached. You did nothing wrong except shop there."
     ],
     [
      [
       {
        "f": "a",
        "t": "m",
        "k": "bad",
        "l": "same password"
       }
      ],
      "Stuffing",
      "A program tries the pair on a hundred other sites. Your email uses the same password."
     ],
     [
      [
       {
        "f": "a",
        "t": "g",
        "k": "bad",
        "l": "same password"
       },
       {
        "f": "g"
       }
      ],
      "Unique holds",
      "The bank's password was different, so the leaked one is useless there."
     ],
     [
      [
       {
        "f": "u",
        "t": "m",
        "k": "key",
        "l": "new unique"
       },
       {
        "f": "u",
        "t": "g",
        "k": "key",
        "l": "unique"
       }
      ],
      "The repair",
      "One password for each account means that a leak stays where it happened."
     ]
    ]
   },
   "intro": "An attacker does not sit at a login page typing guesses. They take a list of millions of passwords stolen from one site and let a program try them on every other site. If you reuse a password, someone else's breach becomes yours. // Good password advice follows from that picture, and it is simpler than the old rules about symbols and monthly changes.",
   "obj": [
    "Describe the three main ways passwords fall",
    "Choose length over decoration",
    "Explain why reuse is the biggest risk"
   ],
   "code": {
    "h": "Strength in numbers",
    "t": "random 8 characters (94 symbols)      52 bits\nrandom 12 characters                  79 bits\n5 dice words (7,776-word list)        65 bits\n6 dice words                          78 bits\n\"Summer@2026\"                         far fewer: a word, a symbol, a year"
   },
   "demo": {
    "h": "Make a passphrase with dice",
    "s": [
     "Download the EFF long word list, or use any numbered list of 7,776 words",
     "Roll five dice and write the digits in order, such as 41265",
     "Find the matching word",
     "Repeat until you have six words",
     "Test a made-up example of the same style in the lab, never the real one"
    ]
   },
   "apps": [
    "Many sites now check new passwords against breach lists",
    "Companies watch for spraying across staff accounts",
    "Emergency codes for safes and servers use dice-made phrases"
   ],
   "summary": "Passwords fall mainly through reuse, common patterns, stolen databases and phishing. Unique, long, randomly chosen passwords in a manager defeat the first three. The next chapters deal with the fourth.",
   "take": [
    "Reuse is the greatest danger",
    "Length and randomness beat symbols",
    "Change a password for a reason, not by the calendar"
   ],
   "reading": [
    "NIST SP 800-63B, Digital Identity Guidelines",
    "EFF, Dice-Generated Passphrases",
    "Have I Been Pwned, by Troy Hunt"
   ],
   "words": 809,
   "mins": 10
  },
  {
   "n": 42,
   "title": "Password Hashing",
   "desc": "Salt, slowness and how a careful site stores what it must never know.",
   "keys": "salt, bcrypt, Argon2, pepper, rainbow table, scrypt",
   "lab": "hash",
   "related": [
    28,
    41,
    20
   ],
   "sections": [
    {
     "h": "Step one: hash",
     "t": "Store the hash and not the password. At login, hash what was typed and compare. A thief who copies the database gets hashes. But SHA-256 is built to be fast, and a single graphics card can compute billions a second, so common passwords fall at once."
    },
    {
     "h": "Step two: salt",
     "t": "Without a salt, two people with the same password have the same hash, and attackers can use tables prepared in advance, known as **rainbow tables**. A **salt** is a random value, different for each user, mixed in before hashing and stored beside the result. It is not secret. It forces the attacker to attack each account separately."
    },
    {
     "h": "Step three: make it slow",
     "t": "Password hashes such as **bcrypt**, **scrypt** and **Argon2id** are slow on purpose, and the last two also need a lot of memory, which graphics cards lack for each core. If a check takes a quarter of a second, a user never notices, while an attacker's billions of guesses become thousands. A site may add a **pepper**, a secret value kept outside the database."
    }
   ],
   "history": [
    {
     "y": "1979",
     "t": "Morris and Thompson describe salts and slow hashing for Unix passwords."
    },
    {
     "y": "1999",
     "t": "Provos and Mazières present bcrypt, with a cost that can be raised over time."
    },
    {
     "y": "2012",
     "t": "LinkedIn loses millions of unsalted SHA-1 password hashes."
    },
    {
     "y": "2015",
     "t": "Argon2 wins the Password Hashing Competition."
    }
   ],
   "terms": [
    {
     "t": "Salt",
     "d": "A random value stored beside a password hash that makes each hash unique."
    },
    {
     "t": "Rainbow table",
     "d": "A prepared table for reversing unsalted hashes quickly."
    },
    {
     "t": "Argon2id",
     "d": "A modern password hash that uses time and memory to slow attackers."
    },
    {
     "t": "Pepper",
     "d": "A secret value added to password hashes and kept outside the database."
    }
   ],
   "check": [
    {
     "q": "If the salt is not secret, how does it help?",
     "a": "It makes prepared tables useless and stops one guess from being tested against every user at once."
    },
    {
     "q": "Why not use SHA-256 a single time?",
     "a": "It is so fast that an attacker can try billions of guesses a second."
    }
   ],
   "quiz": [
    {
     "q": "What should a site store?",
     "a": "A salted slow hash",
     "w": [
      "The password, encrypted",
      "The password in plain text",
      "A plain SHA-256 hash"
     ],
     "why": "It allows checking without knowing the password."
    },
    {
     "q": "Two users share a password but their stored hashes differ. Why?",
     "a": "Each has a different salt",
     "w": [
      "One hash is wrong",
      "They signed up on different days",
      "The site uses two algorithms"
     ],
     "why": "The salt changes the input to the hash."
    },
    {
     "q": "Why is memory use important in Argon2id?",
     "a": "It limits how many guesses run in parallel on graphics cards",
     "w": [
      "It allows the site to keep more than one password for each user",
      "It hides the password",
      "It makes login faster"
     ],
     "why": "Memory for each guess is costly to supply at scale."
    },
    {
     "q": "A site emails your old password when you click Forgot. What does it show?",
     "a": "It can read stored passwords, which is unsafe",
     "w": [
      "Its email is encrypted",
      "It keeps a second encrypted backup for safety",
      "It has good support"
     ],
     "why": "A hash could not be turned back into your password."
    },
    {
     "q": "What is a pepper?",
     "a": "A secret kept outside the database",
     "w": [
      "A second salt stored in the record",
      "A type of cipher",
      "A password rule"
     ],
     "why": "It helps only if the database is stolen and the pepper is not."
    }
   ],
   "practice": [
    {
     "q": "An attacker can test 10 billion SHA-256 guesses a second but only 10,000 bcrypt guesses. How much longer does the same list take?",
     "a": "One million times as long."
    },
    {
     "q": "Why should the settings, such as memory and passes, be stored with each hash?",
     "a": "So they can be raised for new hashes while old records can still be checked and upgraded at next login."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "person",
      0.4,
      0,
      "New user",
      "Chooses a password."
     ],
     [
      "s",
      "dice",
      0.4,
      3.2,
      "Salt",
      "Random and different for each user."
     ],
     [
      "h",
      "funnel",
      4.4,
      1.6,
      "Slow hash",
      "Takes a quarter of a second on purpose."
     ],
     [
      "d",
      "data",
      8,
      0,
      "Database",
      "Keeps the salt and the result only."
     ],
     [
      "t",
      "spy",
      9.8,
      3.2,
      "Thief",
      "Copies the database."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "u",
        "t": "h",
        "k": "open",
        "l": "password"
       },
       {
        "f": "s",
        "t": "h",
        "k": "open",
        "l": "salt"
       }
      ],
      "Mix",
      "The password meets a fresh random salt."
     ],
     [
      [
       {
        "f": "h",
        "t": "d",
        "k": "lock",
        "l": "salt + hash"
       }
      ],
      "Store",
      "The password is forgotten. Only the salt and the slow hash are written down."
     ],
     [
      [
       {
        "f": "u",
        "t": "h",
        "k": "open",
        "l": "typed again"
       },
       {
        "f": "d",
        "t": "h",
        "k": "open",
        "l": "salt"
       },
       {
        "f": "h",
        "t": "d",
        "k": "open",
        "l": "match?"
       }
      ],
      "Check",
      "At login the same steps run again and the results are compared."
     ],
     [
      [
       {
        "f": "d",
        "t": "t",
        "k": "bad",
        "l": "stolen"
       },
       {
        "f": "t"
       }
      ],
      "A costly theft",
      "Every guess takes real time, and work on one user does not help with the next."
     ]
    ]
   },
   "intro": "A well-built site does not know your password. If it can email you your old password, it has made a serious mistake. It should keep only something that lets it *check* a password. // That something is a salted, deliberately slow hash. Each of those three words solves a separate problem.",
   "obj": [
    "Explain why plain hashes are not enough",
    "Say what a salt does",
    "Choose a modern password hash"
   ],
   "code": {
    "h": "Storing and checking, in outline",
    "t": "sign up:\n  salt   = 16 random bytes\n  record = Argon2id(password, salt, memory = 19 MiB, passes = 2)\n  store:   $argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>\nlog in:\n  read salt and settings from the record\n  compare Argon2id(typed, salt) with the stored hash, in constant time"
   },
   "demo": {
    "h": "See what a salt changes",
    "s": [
     "Open the hash lab and type the same password in both boxes",
     "Notice that the hashes are identical",
     "Add a different random word in front of each",
     "Compare again",
     "Explain to a partner why a prepared table no longer helps"
    ]
   },
   "apps": [
    "Web frameworks such as Django and Laravel use slow salted hashes by default",
    "Disk encryption stretches your password in the same way before it becomes a key",
    "Password managers do it many times over on your device"
   ],
   "summary": "Hashing hides the password, a salt separates the users and slowness makes guessing expensive. Together they turn a stolen database into a long and costly job.",
   "take": [
    "Sites should be unable to tell you your password",
    "Salt is unique, not secret",
    "Slow is a feature here"
   ],
   "reading": [
    "OWASP Password Storage Cheat Sheet",
    "RFC 9106, Argon2",
    "Morris and Thompson, Password Security: A Case History, 1979"
   ],
   "words": 848,
   "mins": 11
  },
  {
   "n": 43,
   "title": "Multi-Factor Authentication",
   "desc": "One-time codes, push prompts, security keys and passkeys, ranked by what they stop.",
   "keys": "MFA, 2FA, OTP, TOTP, passkey, FIDO2, SMS, push fatigue",
   "lab": null,
   "related": [
    41,
    44,
    45
   ],
   "sections": [
    {
     "h": "The three factors",
     "t": "*Something you know* is a password or PIN. *Something you have* is a phone or key. *Something you are* is a fingerprint or face. Two passwords are not two factors, because the same trick steals both. The gain comes from mixing kinds."
    },
    {
     "h": "How app codes work",
     "t": "At set-up the site shows a QR code holding a shared secret. Your app and the site each combine that secret with the current 30-second time step using HMAC, and cut the result to six digits. This is **TOTP**. No signal is needed. The weakness is that you can be tricked into typing the code on a fake site, which passes it on at once."
    },
    {
     "h": "What resists phishing",
     "t": "Text message codes are the weakest, since a criminal may persuade a phone company to move your number, known as **SIM swapping**. Push prompts suffer from fatigue, when people tap Approve just to stop the buzzing. **Security keys** and **passkeys** sign a challenge tied to the real domain. A fake site gets a signature for the wrong name, which is worthless. Any second factor is still far better than none."
    }
   ],
   "history": [
    {
     "y": "1986",
     "t": "RSA SecurID style tokens begin showing changing codes to business users."
    },
    {
     "y": "2011",
     "t": "TOTP is standardised as RFC 6238."
    },
    {
     "y": "2018",
     "t": "FIDO2 and WebAuthn bring security keys to ordinary websites."
    },
    {
     "y": "2022",
     "t": "Apple, Google and Microsoft commit to passkeys across their platforms."
    }
   ],
   "terms": [
    {
     "t": "Factor",
     "d": "A category of evidence used to prove identity."
    },
    {
     "t": "TOTP",
     "d": "A one-time code computed from a shared secret and the time."
    },
    {
     "t": "SIM swapping",
     "d": "Moving a victim's phone number to a criminal's SIM card."
    },
    {
     "t": "Passkey",
     "d": "A login key pair, stored on your device, that works only on the genuine site."
    }
   ],
   "check": [
    {
     "q": "Is a password followed by a security question two factors?",
     "a": "No. Both are things you know and can be stolen in the same way."
    },
    {
     "q": "Why can a passkey not be phished?",
     "a": "The browser includes the site's domain in what is signed. A fake domain gets a signature the real site rejects."
    }
   ],
   "quiz": [
    {
     "q": "Which pair is true two-factor authentication?",
     "a": "A password and a security key",
     "w": [
      "A password and a PIN",
      "A PIN and a birthday",
      "A face and a fingerprint"
     ],
     "why": "It mixes something you know with something you have."
    },
    {
     "q": "What do your app and the site share so that TOTP works?",
     "a": "A secret set up with the QR code",
     "w": [
      "Your password",
      "The phone number on the account",
      "A certificate"
     ],
     "why": "Both calculate the same code from it and the time."
    },
    {
     "q": "Which method best resists phishing?",
     "a": "A passkey",
     "w": [
      "A text message code",
      "An app code",
      "A push prompt"
     ],
     "why": "Its signature is bound to the real domain."
    },
    {
     "q": "You receive ten login prompts you did not start. You should",
     "a": "deny them and change the password",
     "w": [
      "approve one to stop them",
      "wait until they stop, then log in as usual",
      "turn off the second factor"
     ],
     "why": "Someone already has your password."
    },
    {
     "q": "Why keep recovery codes on paper?",
     "a": "You can get in if the phone is lost",
     "w": [
      "They are faster to type",
      "A printed code cannot be used by another person",
      "Sites require paper"
     ],
     "why": "They are the fallback, so store them away from the phone."
    }
   ],
   "practice": [
    {
     "q": "An attacker builds a fake page that relays your password and app code to the real site within seconds. Why does it work, and what would stop it?",
     "a": "The code is valid for about 30 seconds and does not know where it was typed. A passkey or security key would stop it."
    },
    {
     "q": "How likely is a random guess to match a six-digit code?",
     "a": "One in a million for each try, so sites must also limit attempts."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "person",
      0.4,
      1.4,
      "You",
      "Know a password and carry a phone."
     ],
     [
      "f",
      "server",
      5,
      3.4,
      "Fake site",
      "Looks identical and relays what you type."
     ],
     [
      "r",
      "server",
      9.6,
      1.4,
      "Real site",
      "Checks both factors."
     ],
     [
      "c",
      "clock",
      5,
      0,
      "App code",
      "492 039, good for 30 seconds."
     ],
     [
      "k",
      "key",
      0.4,
      3.8,
      "Passkey",
      "Signs only for the real domain."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "u",
        "t": "r",
        "k": "lock",
        "l": "password"
       },
       {
        "f": "c",
        "t": "r",
        "k": "open",
        "l": "492039"
       }
      ],
      "Two proofs",
      "The password alone is not enough. The code shows you also hold the phone."
     ],
     [
      [
       {
        "f": "u",
        "t": "f",
        "k": "bad",
        "l": "password"
       }
      ],
      "The trap",
      "A message leads you to a copy of the page."
     ],
     [
      [
       {
        "f": "u",
        "t": "f",
        "k": "bad",
        "l": "492039"
       },
       {
        "f": "f",
        "t": "r",
        "k": "bad",
        "l": "492039"
       }
      ],
      "Relayed in seconds",
      "The fake site passes on the code before it expires, and gets in."
     ],
     [
      [
       {
        "f": "k",
        "t": "f",
        "k": "open",
        "l": "wrong name"
       },
       {
        "f": "f",
        "t": "r",
        "k": "bad",
        "l": "rejected"
       }
      ],
      "The passkey refuses",
      "The signature names the fake domain, so the real site turns it away."
     ]
    ]
   },
   "intro": "A password is one thing that can be stolen from anywhere in the world. A second factor asks for something else, usually an object in your pocket. A thief then needs both. // Not all second factors are equal. A code by text message and a security key both count as two-step login, yet one can be phished and the other cannot.",
   "obj": [
    "Name the three kinds of factor",
    "Explain how authenticator codes work",
    "Rank methods by resistance to phishing"
   ],
   "code": {
    "h": "How a six-digit code is made",
    "t": "step   = floor(unix time / 30)\nmac    = HMAC-SHA-1(secret, step)\npick 4 bytes at an offset given by the last 4 bits of mac\ncode   = (those bytes, top bit cleared) mod 1,000,000\nBoth sides do this, so nothing is sent until you type it."
   },
   "demo": {
    "h": "Protect your most important account",
    "s": [
     "Start with your main email, because it can reset the others",
     "Open its security settings and add a passkey or an authenticator app",
     "Save the recovery codes on paper in a safe place",
     "Sign out and test the login",
     "Remove text messages as a method if the site allows it"
    ]
   },
   "apps": [
    "Indian banks pair card payments with a second check",
    "Code hosting sites require a second factor from developers",
    "Companies issue hardware keys to staff with wide access"
   ],
   "summary": "Adding a different kind of factor stops an attacker who has only the password. Codes and prompts can still be tricked out of people. Passkeys and security keys are tied to the genuine site and cannot.",
   "take": [
    "Mix kinds of factor",
    "Any second factor beats none",
    "Passkeys and security keys resist phishing"
   ],
   "reading": [
    "RFC 6238, TOTP",
    "FIDO Alliance, Passkeys overview",
    "CISA, Implementing Phishing-Resistant MFA"
   ],
   "words": 878,
   "mins": 11
  },
  {
   "n": 44,
   "title": "Biometrics",
   "desc": "Fingerprints, faces and the odds of a wrong match.",
   "keys": "fingerprint, face recognition, false accept, liveness, template, Aadhaar",
   "lab": null,
   "related": [
    43,
    47,
    48
   ],
   "sections": [
    {
     "h": "From body to template",
     "t": "At enrolment a sensor captures features, such as the places where fingerprint ridges end or split, or the distances and depth of a face. These become a **template**, a list of numbers and not a picture. Each later scan differs slightly because of angle, light or a cut. The system scores the similarity and accepts anything above a threshold."
    },
    {
     "h": "Two kinds of error",
     "t": "Set the threshold low and strangers get in: a **false accept**. Set it high and you are locked out: a **false reject**. You trade one for the other. Apple quotes a chance of about 1 in 50,000 for a random person to match Touch ID with one finger, and 1 in 1,000,000 for Face ID. Rates are worse for twins, and some systems have been less accurate for certain skin tones, ages and sexes."
    },
    {
     "h": "Keep it local",
     "t": "A phone stores the template in a secure chip and does the matching there. The site never receives your fingerprint. It gets a signature from a key that the match released. Large central databases carry more risk: a leaked password can be replaced and a leaked fingerprint cannot. **Liveness detection** checks for a real person, because photos, masks and moulds have fooled weaker sensors."
    }
   ],
   "history": [
    {
     "y": "1892",
     "t": "Francis Galton publishes Finger Prints, and Juan Vucetich helps solve a case in Argentina with one."
    },
    {
     "y": "2009",
     "t": "India creates the authority that issues Aadhaar, now the largest biometric identity system."
    },
    {
     "y": "2013",
     "t": "Touch ID brings fingerprint unlocking to millions of phones."
    },
    {
     "y": "2015",
     "t": "A US government breach exposes 5.6 million people's fingerprints."
    }
   ],
   "terms": [
    {
     "t": "Template",
     "d": "The numeric features stored for comparison with later scans."
    },
    {
     "t": "False accept rate",
     "d": "How often the system accepts the wrong person."
    },
    {
     "t": "False reject rate",
     "d": "How often the system refuses the right person."
    },
    {
     "t": "Liveness detection",
     "d": "Checks that a live person is present, not a photo or mould."
    }
   ],
   "check": [
    {
     "q": "Why is a biometric more like a username than a password?",
     "a": "It identifies you, is visible to others and cannot be changed."
    },
    {
     "q": "What does a website receive when you log in with a fingerprint on your phone?",
     "a": "A signature made by a key on the phone. The fingerprint stays on the device."
    }
   ],
   "quiz": [
    {
     "q": "Raising the match threshold leads to",
     "a": "fewer false accepts and more false rejects",
     "w": [
      "fewer errors of both kinds",
      "more false accepts",
      "more false accepts and fewer false rejects"
     ],
     "why": "A stricter test turns away both strangers and, sometimes, you."
    },
    {
     "q": "What does a phone normally store?",
     "a": "A numeric template in secure hardware",
     "w": [
      "A photo of your finger in the cloud",
      "Your fingerprint on the SIM",
      "Nothing at all"
     ],
     "why": "Matching happens on the device."
    },
    {
     "q": "Why is a leaked biometric worse than a leaked password?",
     "a": "You cannot change it",
     "w": [
      "It is longer",
      "It expires",
      "It is always encrypted"
     ],
     "why": "You have only ten fingers and one face."
    },
    {
     "q": "Liveness detection aims to stop",
     "a": "photos and moulds",
     "w": [
      "slow networks",
      "long passwords",
      "low batteries"
     ],
     "why": "It checks for signs of a real person."
    },
    {
     "q": "A false accept rate of 1 in 50,000 means",
     "a": "about one stranger in 50,000 would match by chance",
     "w": [
      "the owner is refused once in 50,000",
      "the sensor lasts 50,000 scans",
      "the sensor must be replaced after 50,000 scans"
     ],
     "why": "It measures wrong matches."
    }
   ],
   "practice": [
    {
     "q": "A stadium scans 80,000 faces against a watch list with a false match rate of 1 in 1,000 for each person. How many innocent people are flagged?",
     "a": "About 80, which shows why a match must be only the start of a check."
    },
    {
     "q": "When would you prefer a PIN to a fingerprint?",
     "a": "When someone may physically force your finger, or when your hands are wet or injured. Many phones let you require the PIN on demand."
    }
   ],
   "scene": {
    "n": [
     [
      "f",
      "finger",
      0.4,
      1.4,
      "Your finger",
      "Slightly different at every press."
     ],
     [
      "s",
      "chip",
      3.7,
      0,
      "Sensor",
      "Turns ridges into numbers."
     ],
     [
      "t",
      "list",
      7,
      0,
      "Template",
      "Stored at enrolment, on this device only."
     ],
     [
      "m",
      "scale",
      5.4,
      3.2,
      "Match score",
      "Close enough, or not?"
     ],
     [
      "k",
      "key",
      9.8,
      3.2,
      "Device key",
      "Released by a match."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "f",
        "t": "s",
        "k": "open",
        "l": "scan"
       },
       {
        "f": "s",
        "t": "t",
        "k": "open",
        "l": "features"
       }
      ],
      "Enrol",
      "The sensor saves a list of features, not a picture."
     ],
     [
      [
       {
        "f": "f",
        "t": "s",
        "k": "open",
        "l": "scan"
       },
       {
        "f": "s",
        "t": "m",
        "k": "open",
        "l": "new"
       },
       {
        "f": "t",
        "t": "m",
        "k": "open",
        "l": "saved"
       }
      ],
      "Compare",
      "Today's scan is never identical. The system scores how alike they are."
     ],
     [
      [
       {
        "f": "m",
        "t": "k",
        "k": "open",
        "l": "92 of 100"
       },
       {
        "f": "k"
       }
      ],
      "Above the line",
      "The score passes the threshold, so the phone releases its key."
     ],
     [
      [
       {
        "f": "f",
        "t": "s",
        "k": "bad",
        "l": "stranger"
       },
       {
        "f": "s",
        "t": "m",
        "k": "bad",
        "l": "31 of 100"
       }
      ],
      "Below the line",
      "A stranger scores low. Move the line down and he might pass. Move it up and you might fail."
     ]
    ]
   },
   "intro": "Your fingerprint unlocks your phone in a third of a second. It feels like a perfect key: always with you, never forgotten. It also has two awkward properties. You leave copies of it on every glass, and you cannot change it. // Biometrics are useful, provided you understand that they measure *similarity* and not equality.",
   "obj": [
    "Describe enrolment and matching",
    "Interpret false accept and false reject rates",
    "Explain why templates should stay on the device"
   ],
   "code": {
    "h": "The threshold decides",
    "t": "score 0 -------------------------------- 100\nstrangers:   mostly 5 to 40\nyou:         mostly 70 to 98\nthreshold 45   almost never rejects you, a few strangers pass\nthreshold 60   a good balance\nthreshold 85   strangers never pass, you are often refused    (illustrative)"
   },
   "demo": {
    "h": "Test a threshold with handwriting",
    "s": [
     "Ask five friends to sign their names five times each",
     "Pick one signature as the template",
     "Have another person score each sample from 0 to 10 for similarity",
     "Choose a pass mark and count false accepts and rejects",
     "Move the mark by one and count again"
    ]
   },
   "apps": [
    "Phones and laptops unlock with local matching",
    "Airports compare your face with the chip in your passport",
    "Banks sometimes use voice as one signal among several"
   ],
   "summary": "Biometrics compare a scan with a stored template and accept a close enough match. They are convenient for unlocking a local key, and they need care because errors are certain and replacement is impossible.",
   "take": [
    "Matching is about similarity",
    "Thresholds trade one error for another",
    "Keep templates on the device"
   ],
   "reading": [
    "Introduction to Biometrics by Jain, Ross and Nandakumar",
    "NIST Face Recognition Vendor Test, part 3: Demographic Effects",
    "Apple Platform Security guide"
   ],
   "words": 868,
   "mins": 11
  },
  {
   "n": 45,
   "title": "Authentication Protocols",
   "desc": "OAuth 2.0 and OpenID Connect: letting one site vouch for you to another.",
   "keys": "OAuth, OpenID Connect, token, SSO, JWT, scope, PKCE",
   "lab": null,
   "related": [
    43,
    46,
    47
   ],
   "sections": [
    {
     "h": "Four parties",
     "t": "You are the *resource owner*. The printing site is the *client*. The *authorisation server* checks your login and asks for consent. The *resource server* holds the photos. The client receives an **access token**, a pass that is limited in time and in **scope**, such as *read photos*. It never sees your password."
    },
    {
     "h": "The code flow",
     "t": "The client sends your browser to the authorisation server. You log in there and approve. The browser returns to the client with a short-lived **code**. The client swaps that code for a token over a direct connection. **PKCE** ties the swap to the client that started it: the client first sends the hash of a random value, then must show the value itself. A stolen code is then useless."
    },
    {
     "h": "Login on top",
     "t": "An access token says what may be done, not who is present. OpenID Connect adds an **ID token**, a signed statement with your identifier, the issuer, the intended client and an expiry. Usually it is a **JWT**, three Base64 parts joined by dots. Clients must check the signature, the issuer and the audience. JWTs are signed and *not* encrypted, so anyone holding one can read it."
    }
   ],
   "history": [
    {
     "y": "2007",
     "t": "OAuth 1.0 is drafted by a group of web developers."
    },
    {
     "y": "2012",
     "t": "OAuth 2.0 is published as RFC 6749."
    },
    {
     "y": "2014",
     "t": "OpenID Connect is launched."
    },
    {
     "y": "2015",
     "t": "PKCE is published as RFC 7636, at first for mobile apps."
    }
   ],
   "terms": [
    {
     "t": "OAuth 2.0",
     "d": "A protocol that grants an app limited access without sharing a password."
    },
    {
     "t": "Scope",
     "d": "The list of permissions attached to a token."
    },
    {
     "t": "Access token",
     "d": "A time-limited pass that lets an app call a service."
    },
    {
     "t": "ID token",
     "d": "A signed statement in OpenID Connect about who logged in."
    }
   ],
   "check": [
    {
     "q": "Why return a code first and not the token itself?",
     "a": "The code passes through the browser, where it might leak. The token is then fetched over a direct, protected connection."
    },
    {
     "q": "Does removing an app's access require a password change?",
     "a": "No. The app never had your password. Revoking the token is enough."
    }
   ],
   "quiz": [
    {
     "q": "What does OAuth 2.0 mainly provide?",
     "a": "Delegated, limited access",
     "w": [
      "Password storage",
      "Encryption of files",
      "Encrypted storage of passwords"
     ],
     "why": "It lets an app act for you within a scope."
    },
    {
     "q": "Which adds identity on top of OAuth?",
     "a": "OpenID Connect",
     "w": [
      "TLS",
      "PKCE",
      "HSTS"
     ],
     "why": "It defines the ID token."
    },
    {
     "q": "What must a client check in an ID token?",
     "a": "Signature, issuer, audience and expiry",
     "w": [
      "Only the email",
      "The colour of the logo",
      "Only that the email address is spelled correctly"
     ],
     "why": "Skipping any of these lets forged or misdirected tokens through."
    },
    {
     "q": "What does PKCE protect against?",
     "a": "A stolen authorisation code",
     "w": [
      "A weak password",
      "A lost or forgotten password",
      "Expired certificates"
     ],
     "why": "The thief lacks the random value that must accompany the code."
    },
    {
     "q": "A torch app asks to read your contacts and email. You should",
     "a": "refuse, since the scope does not fit the purpose",
     "w": [
      "accept, since tokens expire",
      "accept if the logo is familiar",
      "accept, then change your email password afterwards"
     ],
     "why": "The request goes beyond what a torch needs."
    }
   ],
   "practice": [
    {
     "q": "A site shows its own form asking for your email provider's password to import contacts. What is wrong?",
     "a": "It should send you to the provider's own page and use a limited token. Never type that password there."
    },
    {
     "q": "Decode the claim aud: \"print-shop-client\". What should a different site do with this token?",
     "a": "Reject it. The token was issued for another client."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "person",
      0.4,
      0,
      "You",
      "Own the photos."
     ],
     [
      "c",
      "laptop",
      0.4,
      3.2,
      "Print shop",
      "Wants to read them."
     ],
     [
      "a",
      "shield",
      5.4,
      0,
      "Login provider",
      "Knows you and asks for consent."
     ],
     [
      "p",
      "grid",
      9.8,
      3.2,
      "Photo album",
      "Opens for a valid pass."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c",
        "t": "a",
        "k": "open",
        "l": "read photos?"
       }
      ],
      "Ask to be introduced",
      "The shop sends you to the provider. It does not ask for your password."
     ],
     [
      [
       {
        "f": "u",
        "t": "a",
        "k": "lock",
        "l": "login + yes"
       }
      ],
      "Consent",
      "You log in at the provider and approve one scope: read photos."
     ],
     [
      [
       {
        "f": "a",
        "t": "c",
        "k": "open",
        "l": "code"
       },
       {
        "f": "c",
        "t": "a",
        "k": "open",
        "l": "code + proof"
       }
      ],
      "Swap the code",
      "The shop trades a short-lived code for a token. PKCE proves that it is the same shop that began."
     ],
     [
      [
       {
        "f": "a",
        "t": "c",
        "k": "key",
        "l": "token"
       },
       {
        "f": "c",
        "t": "p",
        "k": "key",
        "l": "token"
       },
       {
        "f": "p",
        "t": "c",
        "k": "open",
        "l": "photos"
       }
      ],
      "A limited pass",
      "The token opens the album for reading, for an hour. You can cancel it at any time."
     ]
    ]
   },
   "intro": "A photo printing site wants your pictures from a cloud album. In the bad old days it asked for your album password and could then do anything you could. Today you press *Continue with...*, approve a short list, and it receives a limited pass instead. // The protocol behind that is **OAuth 2.0**. **OpenID Connect** adds a layer on top that says who you are.",
   "obj": [
    "Tell delegation from login",
    "Follow the authorisation code flow",
    "Read a consent screen critically"
   ],
   "code": {
    "h": "What is inside an ID token",
    "t": "{\n  \"iss\": \"https://accounts.example\",     who issued it\n  \"sub\": \"248289761001\",                 stable id for you\n  \"aud\": \"print-shop-client\",            who it is meant for\n  \"exp\": 1798455600,                     when it stops working\n  \"email\": \"asha@mail.example\"\n}\nFollowed by a signature that the client must verify."
   },
   "demo": {
    "h": "Review your connected apps",
    "s": [
     "Open the security page of your main email or social account",
     "Find the list of third-party apps with access",
     "For each one, read its scopes",
     "Remove any you do not recognise or no longer use",
     "Note one that asked for more than it needed"
    ]
   },
   "apps": [
    "Single sign-on lets staff use one login across company tools",
    "Budget apps read bank data through similar consent flows",
    "TVs log in by showing a code you approve on your phone"
   ],
   "summary": "OAuth hands out limited passes instead of passwords, and OpenID Connect adds a signed statement of identity. The safety lies in short codes, narrow scopes and careful checking of tokens.",
   "take": [
    "Never give one site another site's password",
    "Read the scopes before approving",
    "Signed does not mean secret"
   ],
   "reading": [
    "RFC 6749, The OAuth 2.0 Authorization Framework",
    "OpenID Connect Core 1.0",
    "OAuth 2.0 Simplified by Aaron Parecki"
   ],
   "words": 839,
   "mins": 10
  },
  {
   "n": 46,
   "title": "Access Control",
   "desc": "Roles, permissions and the rule of least privilege.",
   "keys": "RBAC, ABAC, least privilege, authorisation, ACL, separation of duties",
   "lab": null,
   "related": [
    45,
    61,
    69
   ],
   "sections": [
    {
     "h": "Ways to write the rules",
     "t": "An **access control list** attaches names to each object: this file, these readers. **Role-based** control, or RBAC, gives permissions to roles and roles to people, so when Meera changes job you change one line. **Attribute-based** control, or ABAC, uses conditions: a doctor may read a record *if* the patient is on their ward *and* it is during their shift."
    },
    {
     "h": "Least privilege",
     "t": "Give each person and program only the access its job needs, for only as long as needed. If a web server's account can read one table, a break-in leaks one table. **Separation of duties** splits a risky action between two people, such as one who raises a payment and another who approves it. Review access regularly, because permissions pile up as people change posts."
    },
    {
     "h": "The commonest mistake",
     "t": "A page shows your invoice at `/invoice?id=1041`. You change the number to 1042 and see someone else's. The site checked that you were logged in and never checked that invoice 1042 is yours. The fix is to check permission on the server, for every request, and refuse by default. Hiding a button is decoration and not control."
    }
   ],
   "history": [
    {
     "y": "1971",
     "t": "Butler Lampson describes the access matrix model."
    },
    {
     "y": "1975",
     "t": "Saltzer and Schroeder publish design principles including least privilege."
    },
    {
     "y": "1992",
     "t": "Ferraiolo and Kuhn propose role-based access control."
    },
    {
     "y": "2021",
     "t": "Broken access control rises to first place in the OWASP Top 10."
    }
   ],
   "terms": [
    {
     "t": "Authorisation",
     "d": "Deciding what an identified person or program may do."
    },
    {
     "t": "Role-based access control",
     "d": "Granting permissions to roles and roles to people."
    },
    {
     "t": "Least privilege",
     "d": "Giving only the access needed, for only as long as needed."
    },
    {
     "t": "Separation of duties",
     "d": "Splitting a sensitive task so no one person can complete it alone."
    }
   ],
   "check": [
    {
     "q": "Why refuse by default?",
     "a": "A forgotten rule then causes an inconvenience, not a leak."
    },
    {
     "q": "How does RBAC help when someone leaves?",
     "a": "Removing their roles removes all the access that came with them."
    }
   ],
   "quiz": [
    {
     "q": "Deciding whether a user may delete a file is",
     "a": "authorisation",
     "w": [
      "authentication",
      "encryption",
      "hashing"
     ],
     "why": "Identity is already known. The question is permission."
    },
    {
     "q": "Changing an id in the address reveals another person's bill. What failed?",
     "a": "An ownership check on the server",
     "w": [
      "The password rules",
      "The encryption between browser and server",
      "The database backup"
     ],
     "why": "The server never asked whether the record belongs to the user."
    },
    {
     "q": "Which follows least privilege?",
     "a": "A backup program that can read but not delete",
     "w": [
      "An intern with full administrator rights",
      "Shared logins for convenience",
      "Access that never expires"
     ],
     "why": "It has just what the job requires."
    },
    {
     "q": "In ABAC, access depends on",
     "a": "attributes such as time, place and relationship",
     "w": [
      "job title only",
      "the file size",
      "the order in which people joined the company"
     ],
     "why": "Conditions are evaluated at each request."
    },
    {
     "q": "Why is hiding a button not access control?",
     "a": "Anyone can send the request directly",
     "w": [
      "The button can still be seen by administrators",
      "Users dislike it",
      "It breaks the layout"
     ],
     "why": "The server must enforce the rule."
    }
   ],
   "practice": [
    {
     "q": "A finance assistant moves to marketing and keeps her old access. Name the risk and the habit that prevents it.",
     "a": "Privilege creep. Regular access reviews, and removing old roles when people move."
    },
    {
     "q": "Write a rule in words for who may read a medical record.",
     "a": "A clinician currently treating the patient may read it during their shift, and every view is recorded."
    }
   ],
   "scene": {
    "n": [
     [
      "m",
      "woman",
      0.4,
      0,
      "Meera",
      "Logged in. Identity is known."
     ],
     [
      "i",
      "person",
      0.4,
      3.2,
      "Intern",
      "Also logged in."
     ],
     [
      "r",
      "list",
      4,
      1.6,
      "Role table",
      "Nurse: read ward records."
     ],
     [
      "g",
      "wall",
      7,
      1.6,
      "Gate",
      "Checks every request. Refuses by default."
     ],
     [
      "d",
      "data",
      10,
      1.6,
      "Records",
      "One row for each patient."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "m",
        "t": "r",
        "k": "open",
        "l": "who am I?"
       }
      ],
      "From person to role",
      "Meera is a nurse. The table says what nurses may do."
     ],
     [
      [
       {
        "f": "r",
        "t": "g",
        "k": "open",
        "l": "read ward 3"
       },
       {
        "f": "m",
        "t": "g",
        "k": "open",
        "l": "record 311"
       },
       {
        "f": "g",
        "t": "d",
        "k": "open",
        "l": "allowed"
       }
      ],
      "Allowed",
      "The record is on her ward, so the gate opens for reading only."
     ],
     [
      [
       {
        "f": "i",
        "t": "g",
        "k": "open",
        "l": "record 311"
       },
       {
        "f": "g"
       }
      ],
      "Refused",
      "The intern is genuine and logged in, but has no such permission."
     ],
     [
      [
       {
        "f": "i",
        "t": "d",
        "k": "bad",
        "l": "id = 312"
       }
      ],
      "The missing check",
      "If the page trusts the number in the address, anyone can walk round the gate. Check on the server each time."
     ]
    ]
   },
   "intro": "Knowing *who* someone is does not tell you *what they may do*. A hospital cleaner and a surgeon both have staff cards. Only one should open the drug cabinet, and neither should edit the payroll. // This second question is **authorisation**. Broken access control has topped the OWASP list of web application risks, mostly through simple omissions.",
   "obj": [
    "Tell authentication from authorisation",
    "Design a small role table",
    "Apply least privilege"
   ],
   "code": {
    "h": "Check on the server, every time",
    "t": "function getInvoice(user, id) {\n  const inv = db.invoices.find(id);\n  if (!inv) throw notFound();\n  const allowed = inv.ownerId === user.id || user.roles.includes(\"accounts\");\n  if (!allowed) throw notFound();     // do not reveal that it exists\n  return inv;\n}"
   },
   "demo": {
    "h": "Design roles for a school",
    "s": [
     "List the people: student, parent, teacher, office, head",
     "List the actions: view marks, enter marks, change marks, view fees, edit fees",
     "Draw a grid and tick the fewest boxes that let everyone work",
     "Find one action that should need two people",
     "Ask what happens when a teacher leaves"
    ]
   },
   "apps": [
    "Cloud platforms use roles and policies for every service",
    "Phones ask permission before an app uses the camera",
    "Banks require two people for large transfers"
   ],
   "summary": "Access control decides what a known identity may do. Roles keep the rules manageable, least privilege limits damage and server-side checks on every request make the rules real.",
   "take": [
    "Identity and permission are separate questions",
    "Refuse by default",
    "Check on the server at every request"
   ],
   "reading": [
    "Saltzer and Schroeder, The Protection of Information in Computer Systems, 1975",
    "OWASP Authorization Cheat Sheet",
    "NIST, Role Based Access Control project"
   ],
   "words": 805,
   "mins": 10
  },
  {
   "n": 47,
   "title": "Digital Identity",
   "desc": "Accounts, national IDs and credentials you can carry yourself.",
   "keys": "digital identity, Aadhaar, DigiLocker, verifiable credentials, eIDAS, SSI",
   "lab": null,
   "related": [
    44,
    45,
    48
   ],
   "sections": [
    {
     "h": "Three words to separate",
     "t": "An **identifier** points to someone, such as an account number. A **credential** is a statement by an issuer, such as a degree. **Identity proofing** is checking at the start that a person is who they claim. Systems fail when an identifier is treated as proof. Knowing a number should never be enough to act as its owner."
    },
    {
     "h": "Three models",
     "t": "In the *central* model each site holds its own account for you. In the *federated* model a provider such as your email service or employer vouches for you. That is convenient, but the provider sees where you go. In the *wallet* model an issuer signs a credential, you hold it on your phone, and you show it directly to whoever needs it. The issuer is not told."
    },
    {
     "h": "Prove less",
     "t": "With **selective disclosure** you reveal only the fields that are needed. With a **zero-knowledge proof** you can show that a statement is true, for example *over 18*, without the birth date. India's Aadhaar offers yes-or-no checks, virtual numbers and offline files. The European Union is rolling out identity wallets. Each design must balance fraud, convenience, inclusion of people without phones, and the risk of tracking."
    }
   ],
   "history": [
    {
     "y": "2002",
     "t": "Estonia issues national ID cards with keys for digital signing."
    },
    {
     "y": "2010",
     "t": "The first Aadhaar numbers are issued in India."
    },
    {
     "y": "2015",
     "t": "DigiLocker opens as a store for official documents in India."
    },
    {
     "y": "2022",
     "t": "The W3C publishes Verifiable Credentials 1.1."
    },
    {
     "y": "2024",
     "t": "The EU adopts a regulation creating digital identity wallets."
    }
   ],
   "terms": [
    {
     "t": "Identifier",
     "d": "A label that points to a person or account, not proof of being them."
    },
    {
     "t": "Credential",
     "d": "A statement about someone made and signed by an issuer."
    },
    {
     "t": "Selective disclosure",
     "d": "Revealing only the parts of a credential that are needed."
    },
    {
     "t": "Zero-knowledge proof",
     "d": "Showing that a statement is true without revealing why or any other detail."
    }
   ],
   "check": [
    {
     "q": "Why should an ID number not work as a password?",
     "a": "It is shared with many offices, and it cannot be changed easily."
    },
    {
     "q": "What privacy gain does a wallet have over a federated login?",
     "a": "The issuer need not learn where and when you use the credential."
    }
   ],
   "quiz": [
    {
     "q": "Which is a credential?",
     "a": "A signed statement that Asha has a degree",
     "w": [
      "Asha's roll number",
      "The username Asha chose for her email",
      "Asha's IP address"
     ],
     "why": "An issuer vouches for a claim about her."
    },
    {
     "q": "What is the drawback of federated login?",
     "a": "The provider can see which sites you use",
     "w": [
      "You need many passwords",
      "It works only on paper",
      "You must remember a password for each site"
     ],
     "why": "Each login passes through the provider."
    },
    {
     "q": "Proving you are over 18 without a birth date is an example of",
     "a": "selective disclosure or zero-knowledge proof",
     "w": [
      "logging in through your employer's account",
      "single sign-on",
      "frequency analysis"
     ],
     "why": "Only the needed fact is revealed."
    },
    {
     "q": "In the wallet model, who holds the credential?",
     "a": "The person",
     "w": [
      "The website",
      "The advertiser",
      "The network"
     ],
     "why": "The holder presents it directly."
    },
    {
     "q": "What is identity proofing?",
     "a": "Checking a person at the start, before issuing an account or credential",
     "w": [
      "Choosing a password",
      "Asking for the password again before each sensitive action is allowed",
      "Deleting old accounts"
     ],
     "why": "Everything later depends on this first check."
    }
   ],
   "practice": [
    {
     "q": "A club wants to know that members live in the city. What is the least it could ask for?",
     "a": "A signed claim of city of residence = yes, with no street address."
    },
    {
     "q": "Name one group a phone-only identity system could exclude, and a remedy.",
     "a": "People without smartphones. Keep cards, paper and assisted counters as equal options."
    }
   ],
   "scene": {
    "n": [
     [
      "g",
      "plant",
      0.4,
      0,
      "Issuer",
      "Checks you once and signs a statement."
     ],
     [
      "w",
      "phone",
      5,
      1.6,
      "Your wallet",
      "Holds signed credentials."
     ],
     [
      "y",
      "person",
      0.4,
      3.2,
      "You",
      "Decide what to show."
     ],
     [
      "c",
      "person",
      9.6,
      0,
      "Cinema",
      "Needs one fact: over 18."
     ],
     [
      "l",
      "spy",
      9.6,
      3.2,
      "Data hoarder",
      "Would love a copy of your card."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "g",
        "t": "w",
        "k": "key",
        "l": "signed licence"
       }
      ],
      "Issue",
      "The office checks your papers once and puts a signed credential in your wallet."
     ],
     [
      [
       {
        "f": "c",
        "t": "w",
        "k": "open",
        "l": "over 18?"
       }
      ],
      "A small question",
      "The cinema asks for one fact."
     ],
     [
      [
       {
        "f": "y",
        "t": "w",
        "k": "open",
        "l": "approve"
       },
       {
        "f": "w",
        "t": "c",
        "k": "open",
        "l": "yes + proof"
       }
      ],
      "A small answer",
      "Your wallet proves the fact without your name, address or birth date. The issuer is not contacted."
     ],
     [
      [
       {
        "f": "w",
        "t": "l",
        "k": "bad",
        "l": "full copy"
       }
      ],
      "The old way",
      "A photocopy hands over everything, to be kept and perhaps leaked."
     ]
    ]
   },
   "intro": "On paper you show a card and put it back in your pocket. Online, proving something about yourself often means handing over a copy that may be kept for ever. To buy a film ticket for adults you might reveal your name, address and full birth date to prove one fact. // Digital identity is the search for better ways: proving what is needed and no more.",
   "obj": [
    "Separate identity, identifier and credential",
    "Compare central, federated and wallet models",
    "Explain selective disclosure"
   ],
   "code": {
    "h": "Two ways to prove age",
    "t": "photocopy of an ID card\n  name, address, photo, ID number, 14 March 1999\n\nselective proof from a wallet\n  issuer:   Transport Department (signature valid)\n  claim:    age over 18 = true\n  holder:   signature with the wallet's key"
   },
   "demo": {
    "h": "Find out what you give away",
    "s": [
     "List five times you proved your identity this year",
     "For each, note what was asked for",
     "Mark what was truly necessary",
     "Note who still has a copy",
     "Rewrite one of the cases as a yes-or-no question"
    ]
   },
   "apps": [
    "Digital driving licences are accepted in a growing number of places",
    "Universities issue signed digital degrees",
    "Hotels and SIM sellers check identity by law in many countries"
   ],
   "summary": "Digital identity links people to claims that others can trust. The best designs separate identifiers from proof, let people hold their own credentials and reveal the least that will do.",
   "take": [
    "An identifier is not proof",
    "Ask for a fact and not a document",
    "Convenience and tracking often arrive together"
   ],
   "reading": [
    "W3C, Verifiable Credentials Data Model",
    "NIST SP 800-63, Digital Identity Guidelines",
    "UIDAI documentation on virtual ID and offline verification"
   ],
   "words": 833,
   "mins": 10
  },
  {
   "n": 48,
   "title": "Privacy Technologies",
   "desc": "Tools and laws that limit what others can learn: Tor, VPNs, differential privacy and more.",
   "keys": "Tor, VPN, differential privacy, anonymisation, GDPR, DPDP, tracking",
   "lab": null,
   "related": [
    2,
    40,
    79
   ],
   "sections": [
    {
     "h": "Why names are not enough",
     "t": "Research by Latanya Sweeney suggested that date of birth, sex and postal code together single out most people in the United States. Combine two harmless tables and a person appears. Websites do the same with your browser's fonts, screen and settings, a technique called **fingerprinting**, which works even without cookies."
    },
    {
     "h": "Hiding where you are",
     "t": "A **VPN** sends your traffic through one company's server. The cafe sees only the VPN, and sites see the VPN's address. You have moved your trust to that company. **Tor** passes traffic through three volunteer relays, wrapped in three layers of encryption. The first knows you but not your destination. The last knows the destination but not you. It is slower, and it cannot help if you log in under your own name."
    },
    {
     "h": "Protecting data in bulk",
     "t": "**Differential privacy** adds measured random noise, so results stay useful for groups while no answer reveals whether any one person was included. **Data minimisation** is simpler still: do not collect it. Laws enforce parts of this. Europe's GDPR and India's Digital Personal Data Protection Act of 2023 require a purpose, consent or another lawful basis, and give people rights over their data."
    }
   ],
   "history": [
    {
     "y": "2002",
     "t": "The first public version of Tor is released."
    },
    {
     "y": "2006",
     "t": "Dwork and colleagues define differential privacy, and the AOL logs are exposed."
    },
    {
     "y": "2018",
     "t": "The GDPR takes effect in the European Union."
    },
    {
     "y": "2023",
     "t": "India passes the Digital Personal Data Protection Act."
    }
   ],
   "terms": [
    {
     "t": "Re-identification",
     "d": "Linking supposedly anonymous data back to a person."
    },
    {
     "t": "Onion routing",
     "d": "Sending traffic through several relays, each removing one layer of encryption."
    },
    {
     "t": "Differential privacy",
     "d": "Adding calibrated noise so that results reveal almost nothing about one individual."
    },
    {
     "t": "Data minimisation",
     "d": "Collecting only the data a stated purpose needs."
    }
   ],
   "check": [
    {
     "q": "What can a VPN provider see that your cafe cannot?",
     "a": "The addresses you visit through it, and any unencrypted content."
    },
    {
     "q": "Why does Tor use three relays?",
     "a": "So that no single relay knows both who you are and what you visit."
    }
   ],
   "quiz": [
    {
     "q": "What identified the AOL user?",
     "a": "The content of her searches",
     "w": [
      "Her password",
      "A stolen phone",
      "Her IP address in the file"
     ],
     "why": "The queries themselves pointed to one person."
    },
    {
     "q": "In Tor, which relay sees the destination?",
     "a": "The last one",
     "w": [
      "The first one",
      "All three",
      "None"
     ],
     "why": "It does not know who sent the request."
    },
    {
     "q": "What does differential privacy add?",
     "a": "Random noise",
     "w": [
      "Encryption",
      "A password",
      "Names"
     ],
     "why": "The noise hides any single person's contribution."
    },
    {
     "q": "If 45% answer Yes in the two-coin survey, the estimated true rate is",
     "a": "40%",
     "w": [
      "45%",
      "20%",
      "90%"
     ],
     "why": "2 × (0.45 − 0.25) = 0.40."
    },
    {
     "q": "Data minimisation means",
     "a": "collecting only what is needed",
     "w": [
      "encrypting whatever has been collected",
      "deleting backups daily",
      "encrypting everything"
     ],
     "why": "Data that was never collected cannot leak."
    }
   ],
   "practice": [
    {
     "q": "A gym publishes class attendance with names removed but with age, postcode and exact times. What could go wrong?",
     "a": "A few facts about someone, such as age and usual class, could reveal their record. Group the ages and drop the exact times."
    },
    {
     "q": "You use Tor and log in to your personal email. What has been lost?",
     "a": "The email service knows exactly who you are, though your network still does not see which site you used."
    }
   ],
   "scene": {
    "n": [
     [
      "y",
      "laptop",
      0.4,
      0.4,
      "You",
      "Wrap the request in three layers."
     ],
     [
      "a",
      "net",
      3,
      2.4,
      "Relay 1",
      "Knows you, not the destination."
     ],
     [
      "b",
      "net",
      5.4,
      0,
      "Relay 2",
      "Knows neither end."
     ],
     [
      "c",
      "net",
      7.6,
      2.4,
      "Relay 3",
      "Knows the destination, not you."
     ],
     [
      "s",
      "server",
      10,
      0.4,
      "Website",
      "Sees only relay 3."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "y",
        "t": "a",
        "k": "lock",
        "l": "3 layers"
       }
      ],
      "Wrap",
      "Each layer can be opened by one relay only."
     ],
     [
      [
       {
        "f": "a",
        "t": "b",
        "k": "lock",
        "l": "2 layers"
       }
      ],
      "Peel one",
      "The first relay removes its layer and learns only where to pass it."
     ],
     [
      [
       {
        "f": "b",
        "t": "c",
        "k": "lock",
        "l": "1 layer"
       }
      ],
      "Peel two",
      "The middle relay sees a relay on each side."
     ],
     [
      [
       {
        "f": "c",
        "t": "s",
        "k": "open",
        "l": "request"
       },
       {
        "f": "s"
       }
      ],
      "Peel three",
      "The last relay speaks to the site. Nobody on the route holds both your name and your destination."
     ]
    ]
   },
   "intro": "In 2006 AOL published search logs with the names replaced by numbers. Reporters needed only a few days to identify user 4417749, a woman in Georgia, from the things she had searched for. // Removing a name does not make data anonymous. This chapter covers what does help, for individuals and for organisations.",
   "obj": [
    "Explain re-identification",
    "Compare a VPN with Tor",
    "Describe differential privacy in simple terms"
   ],
   "code": {
    "h": "Randomised response, a simple private survey",
    "t": "Question: Have you ever cheated in an exam?\n1. Toss a coin in secret.\n2. Heads: answer truthfully.\n3. Tails: toss again and say Yes for heads, No for tails.\nAny single Yes may be the coin talking.\nEstimated true rate = 2 x (share of Yes - 0.25)"
   },
   "demo": {
    "h": "Run a private survey",
    "s": [
     "Gather at least ten people",
     "Agree on a harmless question, such as who has eaten breakfast in bed this week",
     "Use the two-coin method above",
     "Count the Yes answers and apply the formula",
     "Discuss why nobody can be sure about any one person"
    ]
   },
   "apps": [
    "Phone makers use differential privacy to learn popular emoji and words",
    "Journalists offer Tor addresses for tips",
    "Census offices add noise to small-area tables"
   ],
   "summary": "Data without names can still point to people. VPNs, Tor, added noise, collecting less and legal rights each cover a different part of the problem.",
   "take": [
    "Anonymous is hard to achieve",
    "A VPN moves trust and Tor divides it",
    "The safest data was never collected"
   ],
   "reading": [
    "Tor Project, Overview",
    "The Algorithmic Foundations of Differential Privacy by Dwork and Roth",
    "Latanya Sweeney, Simple Demographics Often Identify People Uniquely, 2000"
   ],
   "words": 784,
   "mins": 10
  },
  {
   "n": 49,
   "title": "Secure Messaging",
   "desc": "Choosing and using a messenger: groups, backups, metadata and deleted messages.",
   "keys": "messaging, Signal, WhatsApp, group chat, disappearing messages, MLS, RCS",
   "lab": null,
   "related": [
    40,
    48,
    30
   ],
   "sections": [
    {
     "h": "Questions to ask",
     "t": "Is end-to-end encryption on by default, for every chat and call? Is the protocol public, and has it been reviewed? What metadata is kept, and for how long? Are backups end-to-end encrypted? Can you verify a contact's key? Telegram, for instance, encrypts ordinary cloud chats only between you and its servers, and end-to-end encryption is limited to its Secret Chats."
    },
    {
     "h": "Groups",
     "t": "Encrypting a message separately for 500 members is slow. In the **sender key** approach, each member shares one key with the group and then encrypts each message once. When someone leaves, keys must change. **MLS**, a standard from 2023, arranges members in a tree, so that a change costs a few steps and not hundreds. In every design, one careless member can leak everything."
    },
    {
     "h": "Endings and edges",
     "t": "**Disappearing messages** reduce what a lost phone reveals. They do not stop a screenshot or a second camera. Deleting for everyone is a request the other app usually respects. Lock screen previews show text to anyone nearby. Linked computers hold their own copy. Most leaks of private chats come from these edges and never from broken encryption."
    }
   ],
   "history": [
    {
     "y": "1991",
     "t": "PGP brings strong encryption to email users who can manage keys."
    },
    {
     "y": "2014",
     "t": "TextSecure and RedPhone join to become Signal."
    },
    {
     "y": "2016",
     "t": "Signal's protocol reaches over a billion WhatsApp users."
    },
    {
     "y": "2023",
     "t": "Messaging Layer Security is published as RFC 9420."
    }
   ],
   "terms": [
    {
     "t": "Sender key",
     "d": "A key one member shares with a group so each message is encrypted only once."
    },
    {
     "t": "MLS",
     "d": "Messaging Layer Security, a standard for efficient group encryption."
    },
    {
     "t": "Disappearing messages",
     "d": "Messages that delete themselves after a chosen time."
    },
    {
     "t": "Linked device",
     "d": "A computer or tablet connected to a messaging account, holding its own keys."
    }
   ],
   "check": [
    {
     "q": "Does encrypted always mean the company cannot read messages?",
     "a": "No. It may only mean encrypted on the way to the company's server."
    },
    {
     "q": "Why must group keys change when a member leaves?",
     "a": "Otherwise the former member could still decrypt new messages they manage to obtain."
    }
   ],
   "quiz": [
    {
     "q": "What is the first thing to check about a messenger?",
     "a": "Whether end-to-end encryption is on by default",
     "w": [
      "How many stickers it has",
      "Whether it lets you hide your profile photo",
      "The colour of its icon"
     ],
     "why": "Optional protection is often left off."
    },
    {
     "q": "MLS improves groups by",
     "a": "arranging keys in a tree",
     "w": [
      "removing keys",
      "limiting groups to two people",
      "sending messages by post"
     ],
     "why": "Changes then cost only a few steps as groups grow."
    },
    {
     "q": "Disappearing messages cannot stop",
     "a": "a screenshot",
     "w": [
      "storage building up",
      "a lost phone showing old chats",
      "clutter"
     ],
     "why": "The other person can always copy what they see."
    },
    {
     "q": "Where do most private chats leak?",
     "a": "Devices, backups and people",
     "w": [
      "Broken AES",
      "Quantum computers",
      "Weaknesses in the encryption itself"
     ],
     "why": "The encryption is rarely the weak point."
    },
    {
     "q": "What does an unknown linked device suggest?",
     "a": "Someone may be reading your chats on another computer",
     "w": [
      "The app needs an update",
      "Your messages are being backed up by the phone company",
      "A friend changed their number"
     ],
     "why": "Remove it and set an account PIN."
    }
   ],
   "practice": [
    {
     "q": "A message says: Mum, new number, please send money. What do you do?",
     "a": "Call the old number or ask the agreed family code word. Encryption does not prove who is typing."
    },
    {
     "q": "Compare a 200-person group that encrypts to each member separately with one that uses sender keys.",
     "a": "The first encrypts each message 199 times. The second encrypts it once and lets the server copy it."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "woman",
      0.4,
      1.4,
      "Asha",
      "Sends one message to the group."
     ],
     [
      "s",
      "cloud",
      4.6,
      1.4,
      "Server",
      "Copies the sealed message to all."
     ],
     [
      "b",
      "person",
      9.6,
      0,
      "Ravi",
      "Still a member."
     ],
     [
      "c",
      "person",
      9.6,
      2,
      "Meera",
      "Leaves the group."
     ],
     [
      "t",
      "net",
      4.6,
      3.8,
      "Key tree",
      "Shares group keys efficiently."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "s",
        "k": "lock",
        "l": "one sealed copy"
       }
      ],
      "Encrypt once",
      "Asha seals the message with the group's current key."
     ],
     [
      [
       {
        "f": "s",
        "t": "b",
        "k": "lock",
        "l": "copy"
       },
       {
        "f": "s",
        "t": "c",
        "k": "lock",
        "l": "copy"
       }
      ],
      "Fan out",
      "The server hands the same sealed copy to every member. It cannot open it."
     ],
     [
      [
       {
        "f": "c"
       },
       {
        "f": "a",
        "t": "t",
        "k": "key",
        "l": "new key"
       },
       {
        "f": "t",
        "t": "b",
        "k": "key",
        "l": "new key"
       }
      ],
      "Someone leaves",
      "Fresh keys travel through the tree, to everyone except Meera."
     ],
     [
      [
       {
        "f": "a",
        "t": "s",
        "k": "lock",
        "l": "next message"
       },
       {
        "f": "s",
        "t": "b",
        "k": "lock",
        "l": "opens"
       },
       {
        "f": "s",
        "t": "c",
        "k": "lock",
        "l": "stays shut"
       }
      ],
      "Locked out",
      "Even if Meera obtains later messages, her old key does not fit."
     ]
    ]
   },
   "intro": "Two apps both say *encrypted*. One cannot read your chats. The other can, and simply means that the line to its server is protected. The label alone will not tell you which is which. // Chapter 40 explained the engine. This one is about driving: how to judge an app, how groups work, and which habits keep a private chat private.",
   "obj": [
    "Ask the right questions of a messaging app",
    "Explain how group encryption scales",
    "Use safe settings"
   ],
   "code": {
    "h": "A checklist for any app",
    "t": "[ ] end-to-end encrypted by default\n[ ] open protocol with outside reviews\n[ ] key or safety number can be compared\n[ ] encrypted backups available, and turned on\n[ ] little metadata kept, with a clear policy\n[ ] disappearing messages\n[ ] app lock, and previews hidden"
   },
   "demo": {
    "h": "Tidy up your messenger",
    "s": [
     "Open the app's linked devices and remove any you do not recognise",
     "Turn on encrypted backup and store its password in your manager",
     "Hide message previews on the lock screen",
     "Set a second-step PIN on the account",
     "Turn on disappearing messages for one chat and see how it feels"
    ]
   },
   "apps": [
    "Newsrooms publish Signal numbers for sources",
    "Doctors need approved messengers to discuss patients",
    "Families use verified chats to resist voice-cloning scams by agreeing a code word"
   ],
   "summary": "A secure messenger combines default end-to-end encryption with sound group keys, protected backups and little metadata. Good settings and careful people do the rest.",
   "take": [
    "Ask who can read it, not whether it is encrypted",
    "Backups and linked devices need attention",
    "Verify people by another route"
   ],
   "reading": [
    "RFC 9420, The Messaging Layer Security Protocol",
    "EFF, Surveillance Self-Defense: Communicating with Others",
    "Signal, Private Group System"
   ],
   "words": 826,
   "mins": 10
  },
  {
   "n": 50,
   "title": "Password Managers",
   "desc": "One strong secret that guards all the others, and how the vault really works.",
   "keys": "password manager, vault, master password, autofill, passkey, zero knowledge",
   "lab": "password",
   "related": [
    41,
    42,
    43
   ],
   "sections": [
    {
     "h": "Inside the vault",
     "t": "Your **master password** goes through a slow hash such as Argon2id with a salt, and the result is a key. That key unlocks another random key, which decrypts the vault with AES. In a well-designed cloud manager the company stores only the locked vault and never receives the master password. This is often called **zero-knowledge** storage, though it is not the same thing as a zero-knowledge proof."
    },
    {
     "h": "The benefit people forget",
     "t": "Autofill checks the domain. On `paypa1.example` it offers nothing, because it has no entry for that name. So a manager protects you against phishing pages that would fool your eyes. If it unexpectedly refuses to fill, stop and read the address."
    },
    {
     "h": "What can go wrong",
     "t": "In 2022 attackers copied encrypted vaults from LastPass. Some fields such as website addresses were not encrypted, and customers with weak master passwords were exposed to offline guessing. The lessons: pick a long random master passphrase, turn on a second factor, prefer products with public security reviews, and keep an emergency copy of the passphrase on paper. Malware on an unlocked computer can still read what you read."
    }
   ],
   "history": [
    {
     "y": "1997",
     "t": "Bruce Schneier releases Password Safe, a free encrypted password list."
    },
    {
     "y": "2003",
     "t": "KeePass appears as an open-source manager."
    },
    {
     "y": "2022",
     "t": "LastPass discloses the theft of customers' encrypted vault backups."
    },
    {
     "y": "2023",
     "t": "Major managers begin storing passkeys beside passwords."
    }
   ],
   "terms": [
    {
     "t": "Master password",
     "d": "The single password that unlocks a vault."
    },
    {
     "t": "Vault",
     "d": "The encrypted store of passwords and notes."
    },
    {
     "t": "Autofill",
     "d": "Filling a login form automatically after matching the site's domain."
    },
    {
     "t": "Secrets manager",
     "d": "A service that stores keys and passwords for programs."
    }
   ],
   "check": [
    {
     "q": "Is a notebook at home a bad idea?",
     "a": "It is far better than reuse. It cannot be hacked remotely, though it can be lost, seen or burnt, and it does not check domains."
    },
    {
     "q": "Why can the company not reset your master password?",
     "a": "It never had it. If it could open the vault, so could a thief who broke in to the company."
    }
   ],
   "quiz": [
    {
     "q": "What turns the master password into a key?",
     "a": "A slow salted hash",
     "w": [
      "Base64",
      "A simple shift",
      "The company's server"
     ],
     "why": "It runs on your device to resist guessing."
    },
    {
     "q": "Autofill offers nothing on a login page you know well. What should you suspect?",
     "a": "You are on a different domain",
     "w": [
      "The site is faster today",
      "Your password expired",
      "The manager has been deleted"
     ],
     "why": "It matches the exact domain, so a mismatch is a warning."
    },
    {
     "q": "What protected LastPass customers whose vaults were stolen?",
     "a": "A strong master password",
     "w": [
      "Having fewer than twenty saved logins",
      "Their phone number",
      "Incognito mode"
     ],
     "why": "Attackers could only guess offline."
    },
    {
     "q": "Which account should you secure first?",
     "a": "Your main email",
     "w": [
      "A recipe site",
      "An old forum",
      "A weather app"
     ],
     "why": "It can reset most of the others."
    },
    {
     "q": "What does zero-knowledge storage mean here?",
     "a": "The company cannot decrypt your vault",
     "w": [
      "The company knows your hints",
      "The company has no idea who its customers are",
      "The vault has no password"
     ],
     "why": "The keys exist only on your devices."
    }
   ],
   "practice": [
    {
     "q": "Your master passphrase has 6 dice words, or 78 bits. An attacker tests 100,000 a second. Roughly how long is the full search?",
     "a": "2⁷⁸ ÷ 10⁵ is about 3 × 10¹⁸ seconds, or about 100 billion years."
    },
    {
     "q": "List three things to put in an emergency envelope.",
     "a": "The master passphrase, recovery codes for your main email and second factor, and a note of which manager you use."
    }
   ],
   "scene": {
    "n": [
     [
      "y",
      "person",
      0.4,
      0,
      "You",
      "Remember one passphrase."
     ],
     [
      "h",
      "funnel",
      3.6,
      1.7,
      "Slow hash",
      "Runs on your own device."
     ],
     [
      "v",
      "lock",
      6.6,
      0,
      "Vault",
      "Encrypted list of logins."
     ],
     [
      "c",
      "cloud",
      10,
      1.7,
      "Company",
      "Stores the locked vault."
     ],
     [
      "f",
      "server",
      6.6,
      3.7,
      "paypa1.example",
      "A fake page with a familiar look."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "y",
        "t": "h",
        "k": "open",
        "l": "passphrase"
       },
       {
        "f": "h",
        "t": "v",
        "k": "key",
        "l": "key"
       }
      ],
      "Unlock locally",
      "Your device turns the passphrase into a key. The company never sees either."
     ],
     [
      [
       {
        "f": "v",
        "t": "c",
        "k": "lock",
        "l": "locked vault"
       }
      ],
      "Sync",
      "The company holds a box it cannot open and passes it to your other devices."
     ],
     [
      [
       {
        "f": "v",
        "t": "y",
        "k": "open",
        "l": "unique login"
       }
      ],
      "Fill",
      "For each site the manager supplies a different random password."
     ],
     [
      [
       {
        "f": "f",
        "t": "v",
        "k": "bad",
        "l": "fill me?"
       },
       {
        "f": "v"
       }
      ],
      "It is not fooled",
      "The name does not match any entry, so nothing is offered. That silence is a warning."
     ]
    ]
   },
   "intro": "The average person has more than a hundred accounts. Nobody can remember a hundred unique random passwords, so people reuse a few. A password manager removes that choice. It remembers so you do not have to. // Handing every key to one program sounds dangerous. Whether it is depends on how the vault is built, which you now know enough to judge.",
   "obj": [
    "Explain how a vault is encrypted",
    "Weigh the risks against the benefits",
    "Set one up safely"
   ],
   "code": {
    "h": "From master password to vault",
    "t": "salt      = random, stored with the vault\nkey       = Argon2id(master password, salt)     on your device\nvaultKey  = AES-GCM-open(key, wrapped vault key)\nentries   = AES-GCM-open(vaultKey, vault)\n\nthe company stores:  salt, wrapped vault key, vault\nthe company lacks:   master password, key, entries"
   },
   "demo": {
    "h": "Move in an hour",
    "s": [
     "Choose a reputable manager and install it on your phone and computer",
     "Create a six-word passphrase with dice and write it on paper for a safe place",
     "Add your email account first and change its password to a generated one",
     "Add the bank and other money accounts next",
     "Let the rest be captured as you log in over the coming weeks"
    ]
   },
   "apps": [
    "Families share streaming and Wi-Fi passwords in a shared vault",
    "Companies manage staff access and remove it when people leave",
    "Developers keep API keys in a secrets manager instead of in code"
   ],
   "summary": "A password manager swaps many weak memories for one strong secret, encrypted on your device. It also checks domains for you. Choose the master passphrase well and plan for losing it.",
   "take": [
    "One strong passphrase, many random passwords",
    "Trust autofill when it refuses",
    "Keep a paper backup in a safe place"
   ],
   "reading": [
    "Bitwarden Security Whitepaper",
    "1Password Security Design white paper",
    "UK National Cyber Security Centre, guidance on password managers"
   ],
   "words": 851,
   "mins": 11
  }
 ],
 "title": "Passwords, Authentication & Privacy",
 "level": "Beginner to intermediate",
 "desc": "Proving who you are, deciding what you may do, and limiting what others learn about you.",
 "objectives": [
  "Build passwords and logins that resist real attacks",
  "Explain how sites should store credentials",
  "Tell authentication from authorisation"
 ],
 "prereq": [
  "Chapter 28 on hashing is helpful",
  "An email account you can use for practice"
 ],
 "outcomes": [
  "Set up a password manager and a second factor",
  "Explain salted slow hashes",
  "Read an OAuth consent screen with care"
 ]
});
