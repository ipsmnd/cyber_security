K.courses.push({
 "id": 7,
 "chapters": [
  {
   "n": 61,
   "title": "Cybersecurity Fundamentals",
   "desc": "The CIA triad, risk and defence in depth: how defenders think.",
   "keys": "CIA triad, risk, defence in depth, NIST CSF, threat, control",
   "lab": null,
   "related": [
    2,
    62,
    64
   ],
   "sections": [
    {
     "h": "The triad",
     "t": "**Confidentiality**: only the right people see it. **Integrity**: it is correct and unaltered. **Availability**: it works when needed. Different systems rank these differently. A newspaper's site cares about integrity and availability. A diary cares about confidentiality. For a hospital ventilator, availability comes first."
    },
    {
     "h": "Threat, vulnerability, risk",
     "t": "A **threat** is something that could cause harm. A **vulnerability** is a weakness it could use. **Risk** combines how likely that is with how bad it would be. An unlocked shed with a broken chair inside is a large vulnerability and a small risk. You can *reduce* a risk, *avoid* it, *transfer* it through insurance, or *accept* it knowingly."
    },
    {
     "h": "Layers",
     "t": "**Defence in depth** assumes that every single control will fail one day. A phishing email meets a filter, then a trained reader, then a second login factor, then limited permissions, then monitoring, then backups. The attacker must beat them all. Frameworks give this a structure. NIST's Cybersecurity Framework 2.0 uses six functions: govern, identify, protect, detect, respond and recover."
    }
   ],
   "history": [
    {
     "y": "1971",
     "t": "Creeper, an experimental program, moves between ARPANET computers."
    },
    {
     "y": "1988",
     "t": "The Morris worm disrupts a large share of the early internet, and the first CERT is founded."
    },
    {
     "y": "2004",
     "t": "CERT-In, India's national incident response team, begins work."
    },
    {
     "y": "2024",
     "t": "NIST releases version 2.0 of its Cybersecurity Framework."
    }
   ],
   "terms": [
    {
     "t": "CIA triad",
     "d": "Confidentiality, integrity and availability, the three aims of security."
    },
    {
     "t": "Vulnerability",
     "d": "A weakness that could be used to cause harm."
    },
    {
     "t": "Risk",
     "d": "The combination of how likely a harm is and how serious it would be."
    },
    {
     "t": "Defence in depth",
     "d": "Using several independent layers so that one failure is not fatal."
    }
   ],
   "check": [
    {
     "q": "Can accepting a risk be good security?",
     "a": "Yes, if it is a deliberate decision by the right person, written down and reviewed."
    },
    {
     "q": "Why should layers be independent?",
     "a": "If one trick defeats them all, there was really only one layer."
    }
   ],
   "quiz": [
    {
     "q": "Ransomware that locks files mainly attacks",
     "a": "availability",
     "w": [
      "confidentiality",
      "authenticity of email",
      "Moore's law"
     ],
     "why": "The files exist but cannot be used. Many gangs also steal data, which adds a confidentiality breach."
    },
    {
     "q": "A vulnerability is",
     "a": "a weakness",
     "w": [
      "an attacker",
      "a loss",
      "a backup"
     ],
     "why": "It becomes a risk when a threat could use it."
    },
    {
     "q": "Likelihood 2 and impact 5 give a score of",
     "a": "10",
     "w": [
      "7",
      "3",
      "25"
     ],
     "why": "The simple method multiplies them."
    },
    {
     "q": "Buying insurance is an example of",
     "a": "transferring risk",
     "w": [
      "avoiding risk",
      "removing a vulnerability",
      "detecting an attack"
     ],
     "why": "Someone else bears part of the cost."
    },
    {
     "q": "Which best shows defence in depth?",
     "a": "Filter, training, second factor and backups",
     "w": [
      "The same antivirus installed twice on each computer",
      "A longer password policy document",
      "Two copies of the same antivirus"
     ],
     "why": "The layers differ in kind and fail separately."
    }
   ],
   "practice": [
    {
     "q": "Rank confidentiality, integrity and availability for an online exam result service.",
     "a": "Integrity first, since marks must be right. Confidentiality next. Availability matters most on results day."
    },
    {
     "q": "Name a risk you might avoid altogether.",
     "a": "A small shop could avoid storing card numbers by using a payment provider."
    }
   ],
   "scene": {
    "n": [
     [
      "x",
      "letter",
      0.4,
      1.6,
      "Phishing email",
      "Aims for the customer list."
     ],
     [
      "f",
      "funnel",
      3,
      0,
      "Mail filter",
      "Stops most of them."
     ],
     [
      "h",
      "person",
      5.2,
      2.6,
      "Trained reader",
      "Reports what looks odd."
     ],
     [
      "m",
      "phone",
      7.4,
      0,
      "Second factor",
      "A stolen password is not enough."
     ],
     [
      "d",
      "data",
      9.9,
      1.6,
      "Data and backup",
      "Limited access, and copies offline."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "x",
        "t": "f",
        "k": "bad",
        "l": "1,000 sent"
       }
      ],
      "Layer one",
      "The filter blocks 990. Ten get through, because no filter is perfect."
     ],
     [
      [
       {
        "f": "f",
        "t": "h",
        "k": "bad",
        "l": "10 arrive"
       }
      ],
      "Layer two",
      "Nine readers notice. One person clicks and types a password."
     ],
     [
      [
       {
        "f": "h",
        "t": "m",
        "k": "bad",
        "l": "password"
       },
       {
        "f": "m"
       }
      ],
      "Layer three",
      "The thief has the password but not the phone."
     ],
     [
      [
       {
        "f": "m",
        "t": "d",
        "k": "open",
        "l": "blocked"
       },
       {
        "f": "d"
       }
      ],
      "And if that fails",
      "Narrow permissions limit the damage and offline backups allow recovery."
     ]
    ]
   },
   "intro": "No system is perfectly secure, and chasing perfection wastes money that would be better spent elsewhere. Defenders ask a different question: what matters most here, what could go wrong, and what is worth doing about it? // This chapter supplies the vocabulary for that conversation.",
   "obj": [
    "Use the CIA triad on a real system",
    "Calculate a simple risk",
    "Design layers of defence"
   ],
   "code": {
    "h": "A small risk table (score = likelihood x impact, each 1 to 5)",
    "t": "asset            what could happen        L   I   score   action\ncustomer list    phishing leads to theft  4   4    16     second factor, training\nwebsite          offline for a day        3   3     9     backup host\nold printer      misuse                   2   1     2     accept, replace next year\npayroll files    ransomware               3   5    15     offline backups, patching"
   },
   "demo": {
    "h": "Assess your home",
    "s": [
     "List five digital things you would hate to lose or expose",
     "Give each a likelihood and an impact from 1 to 5",
     "Multiply and sort",
     "Choose one action for each of the top two and do one today",
     "Set a date to review the list"
    ]
   },
   "apps": [
    "Banks must report how they manage technology risk",
    "Small shops use the same table to decide on backups",
    "Insurers ask about these controls before offering cover"
   ],
   "summary": "Security aims to keep information confidential, correct and available, in proportion to risk. Independent layers and planned recovery accept that some controls will fail.",
   "take": [
    "Rank the three aims for each system",
    "Risk is likelihood times impact",
    "Plan for failure as well as prevention"
   ],
   "reading": [
    "NIST Cybersecurity Framework 2.0",
    "Security Engineering by Ross Anderson",
    "CERT-In guidelines for small organisations"
   ],
   "words": 737,
   "mins": 10
  },
  {
   "n": 62,
   "title": "Network Security",
   "desc": "Firewalls, segmentation and the idea of trusting nothing by default.",
   "keys": "firewall, segmentation, DMZ, IDS, zero trust, VLAN",
   "lab": null,
   "related": [
    31,
    61,
    68
   ],
   "sections": [
    {
     "h": "Firewalls",
     "t": "A **firewall** compares traffic with rules and allows or drops it. A simple one looks at addresses and ports. A **stateful** one remembers conversations, so it lets in replies to requests you made and blocks strangers. The last rule should always be *deny everything else*. A web application firewall looks inside requests for hostile patterns."
    },
    {
     "h": "Segmentation",
     "t": "Divide the network into zones by purpose and allow only necessary traffic between them. Public servers sit in a **DMZ**, separate from staff machines. Tills, guests, cameras and accounts each get their own zone. A break-in at the guest Wi-Fi then meets another locked door. At home, putting smart bulbs on the guest network uses the same idea."
    },
    {
     "h": "Watching, and zero trust",
     "t": "An **intrusion detection system** looks for known attack patterns or unusual behaviour. An intrusion *prevention* system can block as well. The older model trusted anyone inside the wall. **Zero trust** drops that assumption: every request is checked for identity, device health and permission, wherever it comes from. Remote work and cloud services made the old wall hard to draw."
    }
   ],
   "history": [
    {
     "y": "1980s",
     "t": "Engineers at Digital Equipment Corporation develop early packet filters."
    },
    {
     "y": "1994",
     "t": "Check Point popularises stateful inspection firewalls."
    },
    {
     "y": "2010",
     "t": "John Kindervag at Forrester gives zero trust its name."
    },
    {
     "y": "2013",
     "t": "The Target breach shows the danger of flat networks."
    },
    {
     "y": "2020",
     "t": "NIST publishes SP 800-207 on zero trust architecture."
    }
   ],
   "terms": [
    {
     "t": "Firewall",
     "d": "A device or program that allows or blocks traffic according to rules."
    },
    {
     "t": "Segmentation",
     "d": "Dividing a network into zones with controlled links between them."
    },
    {
     "t": "DMZ",
     "d": "A zone for public-facing servers, separate from the internal network."
    },
    {
     "t": "Zero trust",
     "d": "A model in which no request is trusted because of its location alone."
    }
   ],
   "check": [
    {
     "q": "Why log what the last rule denies?",
     "a": "The record shows probing, and it helps to find legitimate traffic that you blocked by mistake."
    },
    {
     "q": "Does a VPN make a network zero trust?",
     "a": "No. A VPN often places a user inside the wall with wide access. Zero trust checks each request."
    }
   ],
   "quiz": [
    {
     "q": "What should the final firewall rule be?",
     "a": "Deny everything else",
     "w": [
      "Allow everything else",
      "Allow staff",
      "Encrypt everything"
     ],
     "why": "Anything not expected is refused."
    },
    {
     "q": "What does segmentation limit?",
     "a": "How far an intruder can move",
     "w": [
      "How many people may use the internet",
      "Password length",
      "The number of staff"
     ],
     "why": "Each zone boundary is another barrier."
    },
    {
     "q": "A stateful firewall differs because it",
     "a": "remembers ongoing conversations",
     "w": [
      "encrypts everything that passes through",
      "guesses passwords",
      "replaces the router"
     ],
     "why": "It can tell a reply from an unexpected request."
    },
    {
     "q": "Zero trust means",
     "a": "check every request, wherever it comes from",
     "w": [
      "trust no employees at all",
      "switch off the network",
      "refuse all connections from outside the office"
     ],
     "why": "Being inside the office grants nothing by itself."
    },
    {
     "q": "Where should a public web server sit?",
     "a": "In a DMZ",
     "w": [
      "On the accounts network",
      "On a manager's laptop",
      "On the guest Wi-Fi"
     ],
     "why": "If it is broken into, internal systems remain separated."
    }
   ],
   "practice": [
    {
     "q": "Using the rule table, can guest Wi-Fi reach the web server on port 443?",
     "a": "Rule 4 allows guests to the internet only. If the server counts as internal, rule 5 blocks it. A clear definition of *internet* in the rules is needed."
    },
    {
     "q": "What single change would most have limited the 2013 breach?",
     "a": "Separating the supplier's access from the network that carried the tills."
    }
   ],
   "scene": {
    "n": [
     [
      "i",
      "globe",
      0.4,
      1.6,
      "Internet",
      "Customers and strangers alike."
     ],
     [
      "f",
      "wall",
      3.4,
      1.6,
      "Firewall",
      "Five rules. The last one is deny."
     ],
     [
      "w",
      "server",
      6.4,
      0,
      "Web server",
      "In the DMZ."
     ],
     [
      "d",
      "data",
      9.9,
      0,
      "Database",
      "Talks only to the web server."
     ],
     [
      "g",
      "phone",
      6.4,
      3.3,
      "Guest Wi-Fi",
      "Internet only."
     ],
     [
      "t",
      "card",
      9.9,
      3.3,
      "Tills",
      "Their own zone."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "i",
        "t": "f",
        "k": "open",
        "l": "port 443"
       },
       {
        "f": "f",
        "t": "w",
        "k": "open",
        "l": "allowed"
       }
      ],
      "The public door",
      "Web traffic is allowed to reach the web server and nothing else."
     ],
     [
      [
       {
        "f": "w",
        "t": "d",
        "k": "open",
        "l": "query"
       }
      ],
      "One narrow path",
      "The web server may ask the database. Nobody else may."
     ],
     [
      [
       {
        "f": "i",
        "t": "f",
        "k": "bad",
        "l": "port 3389"
       },
       {
        "f": "f"
       }
      ],
      "Refused and logged",
      "Nothing matches, so the last rule drops it."
     ],
     [
      [
       {
        "f": "g",
        "t": "t",
        "k": "bad",
        "l": "let me in"
       },
       {
        "f": "t"
       }
      ],
      "No sideways movement",
      "A guest device cannot reach the tills. In a flat network nothing would have stopped it."
     ]
    ]
   },
   "intro": "In 2013 thieves stole 40 million card numbers from the shops of an American retailer. They got in with a login stolen from a company that serviced its refrigeration systems. Nothing stopped them from travelling from that small doorway to the tills. // Keeping people out matters. Keeping them from *moving around* once they are in matters just as much.",
   "obj": [
    "Explain what a firewall decides",
    "Draw a segmented network",
    "Describe zero trust"
   ],
   "code": {
    "h": "Firewall rules, read from the top",
    "t": "#  from          to            port   action\n1  internet      web server    443    allow\n2  web server    database      5432   allow\n3  staff         web server    443    allow\n4  guest Wi-Fi   internet      any    allow\n5  any           any           any    DENY and log\nGuests cannot reach the database: only rule 5 matches."
   },
   "demo": {
    "h": "Segment a school on paper",
    "s": [
     "Draw boxes for staff laptops, the student lab, the marks server, cameras and guest Wi-Fi",
     "Draw an arrow only where one box truly needs another",
     "Label each arrow with its purpose",
     "Imagine that a camera is taken over and trace how far it can go",
     "Remove one arrow and check that work can still happen"
    ]
   },
   "apps": [
    "Payment card rules reward shops that separate their tills",
    "Hospitals isolate medical devices that cannot be updated",
    "Remote staff reach single applications through identity-aware gateways"
   ],
   "summary": "Firewalls decide what may pass, segmentation stops intruders from spreading and monitoring spots what got through. Zero trust applies those checks to every request.",
   "take": [
    "Deny by default",
    "Draw zones around purposes",
    "Being inside is not proof of being trusted"
   ],
   "reading": [
    "NIST SP 800-207, Zero Trust Architecture",
    "US Senate report on the Target breach, 2014",
    "Building Internet Firewalls by Zwicky, Cooper and Chapman"
   ],
   "words": 801,
   "mins": 10
  },
  {
   "n": 63,
   "title": "Malware and Threats",
   "desc": "Viruses, worms, trojans and ransomware, and what stops them.",
   "keys": "malware, ransomware, virus, worm, trojan, phishing, WannaCry, backup",
   "lab": null,
   "related": [
    61,
    64,
    70
   ],
   "sections": [
    {
     "h": "Names for behaviour",
     "t": "A **virus** attaches to a file and needs someone to open it. A **worm** spreads by itself across a network. A **trojan** pretends to be something useful. **Spyware** watches. **Ransomware** locks data and demands money. A **botnet** is a crowd of infected machines under remote control. One program can be several of these at once."
    },
    {
     "h": "How a ransomware attack unfolds",
     "t": "Most begin with a phishing email, a stolen remote login or an unpatched server. The intruders explore for days, collect passwords, find the backups and copy data out. Only then do they encrypt. The threat is double: pay to unlock, and pay to stop a leak. Because there is a quiet period, good monitoring can catch them before the damage."
    },
    {
     "h": "What works",
     "t": "Patch quickly. Use a second factor on every remote login. Give people limited rights. Filter email attachments. Above all, keep backups by the **3-2-1 rule**: three copies, on two kinds of storage, with one kept offline or unchangeable, and *test restoring them*. Paying is discouraged by police, funds more crime and does not guarantee recovery."
    }
   ],
   "history": [
    {
     "y": "1986",
     "t": "Brain, written in Lahore, spreads on floppy disks as one of the first PC viruses."
    },
    {
     "y": "2000",
     "t": "The ILOVEYOU worm spreads by email to millions of computers in days."
    },
    {
     "y": "2017",
     "t": "WannaCry and NotPetya cause worldwide disruption."
    },
    {
     "y": "2021",
     "t": "Ransomware leads Colonial Pipeline to halt fuel deliveries in the eastern United States."
    }
   ],
   "terms": [
    {
     "t": "Malware",
     "d": "Software written to harm or misuse a system."
    },
    {
     "t": "Worm",
     "d": "Malware that spreads by itself across networks."
    },
    {
     "t": "Ransomware",
     "d": "Malware that locks or steals data to demand payment."
    },
    {
     "t": "Botnet",
     "d": "A network of infected devices controlled by an attacker."
    }
   ],
   "check": [
    {
     "q": "Why is an always-connected backup drive not enough?",
     "a": "Ransomware can encrypt it along with everything else."
    },
    {
     "q": "Why do attackers wait before encrypting?",
     "a": "They look for valuable data, higher privileges and the backups, so that the victim has fewer choices."
    }
   ],
   "quiz": [
    {
     "q": "What makes a worm different from a virus?",
     "a": "It spreads without help from a user",
     "w": [
      "It always destroys the files that it finds",
      "It affects only phones",
      "It cannot be removed"
     ],
     "why": "It exploits network services directly."
    },
    {
     "q": "In the 3-2-1 rule, the 1 stands for",
     "a": "one copy offline or unchangeable",
     "w": [
      "one password",
      "one computer",
      "one person who knows the password"
     ],
     "why": "It survives an attack on the live network."
    },
    {
     "q": "WannaCry could have been stopped on most machines by",
     "a": "installing a two-month-old patch",
     "w": [
      "a longer password",
      "using a private browsing window",
      "private browsing"
     ],
     "why": "It used a flaw for which Microsoft had already issued an update."
    },
    {
     "q": "A free game that secretly records keystrokes is",
     "a": "a trojan",
     "w": [
      "a worm",
      "a firewall",
      "a salt"
     ],
     "why": "It hides behind something desirable."
    },
    {
     "q": "Why does paying a ransom not settle the matter?",
     "a": "Data may not be restored and may still be leaked",
     "w": [
      "Banks always reverse payments that were made under pressure",
      "The police return the money",
      "It fixes the vulnerability"
     ],
     "why": "You rely on the word of criminals, and the way in is still open."
    }
   ],
   "practice": [
    {
     "q": "A small clinic has one server and a USB backup that is always plugged in. Suggest two improvements in order.",
     "a": "First rotate two USB disks so that one is always unplugged. Then add an encrypted cloud copy with version history."
    },
    {
     "q": "Which part of a ransomware attack gives defenders the best chance?",
     "a": "The quiet period after entry, when unusual logins, new administrator accounts or large copies can be noticed."
    }
   ],
   "scene": {
    "n": [
     [
      "e",
      "letter",
      0.4,
      0,
      "Attachment",
      "Looks like an invoice."
     ],
     [
      "p",
      "laptop",
      3.7,
      1.7,
      "Office PC",
      "One person opens the file."
     ],
     [
      "s",
      "server",
      7,
      0,
      "File server",
      "Everyone's documents."
     ],
     [
      "b",
      "data",
      10,
      1.7,
      "Online backup",
      "Always connected."
     ],
     [
      "o",
      "lock",
      7,
      3.6,
      "Offline copy",
      "Unplugged since last night."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "e",
        "t": "p",
        "k": "bad",
        "l": "invoice.pdf?"
       }
      ],
      "The way in",
      "A convincing message leads someone to open a file."
     ],
     [
      [
       {
        "f": "p",
        "t": "s",
        "k": "bad",
        "l": "exploring"
       }
      ],
      "The quiet days",
      "The intruders look around, collect passwords and copy data. This is the best time to catch them."
     ],
     [
      [
       {
        "f": "s",
        "t": "b",
        "k": "bad",
        "l": "locked"
       }
      ],
      "The loud moment",
      "Files are encrypted, along with every backup that was connected."
     ],
     [
      [
       {
        "f": "o",
        "t": "s",
        "k": "open",
        "l": "restore"
       },
       {
        "f": "s"
       }
      ],
      "The way back",
      "The unplugged copy was out of reach. Clean the machines, close the way in, then restore."
     ]
    ]
   },
   "intro": "On 12 May 2017 hospital screens across England turned red and demanded payment. The program behind it, WannaCry, spread by itself from machine to machine in over 150 countries. The fix for the flaw it used had been available for two months. // Knowing how malicious software behaves helps you to choose defences that matter. This chapter describes behaviour and protection, not construction.",
   "obj": [
    "Classify malware by how it spreads and what it does",
    "Outline a ransomware attack",
    "Apply the backup rule"
   ],
   "code": {
    "h": "The 3-2-1 backup rule",
    "t": "3 copies    the original + backup A + backup B\n2 kinds     for example a disk and a cloud store\n1 offline   unplugged, or locked against changes\n\ntest:  once a month, restore one random file\n       once a year, restore a whole machine"
   },
   "demo": {
    "h": "Rehearse a recovery",
    "s": [
     "Choose a folder of unimportant files",
     "Copy it to a USB disk and to a cloud service",
     "Unplug the disk",
     "Rename the original folder and pretend it is gone",
     "Time how long it takes to restore everything, and write down what was missing"
    ]
   },
   "apps": [
    "Hospitals keep paper procedures for system failures",
    "Mail services open attachments in isolated machines first",
    "Police and security firms sometimes publish free decryption tools through No More Ransom"
   ],
   "summary": "Malware is named for how it spreads and what it does. Ransomware is the most disruptive today, and patching, second factors, limited rights and tested offline backups blunt it.",
   "take": [
    "Worms need no click",
    "Attackers explore before they strike",
    "A backup is real only after a test restore"
   ],
   "reading": [
    "CISA, StopRansomware guide",
    "UK National Audit Office, Investigation: WannaCry cyber attack and the NHS",
    "The No More Ransom project"
   ],
   "words": 820,
   "mins": 10
  },
  {
   "n": 64,
   "title": "Vulnerability Management",
   "desc": "Finding, ranking and fixing weaknesses before someone uses them.",
   "keys": "CVE, CVSS, patching, EPSS, KEV, zero-day, SBOM",
   "lab": null,
   "related": [
    61,
    63,
    66
   ],
   "sections": [
    {
     "h": "Names and scores",
     "t": "Each public flaw gets a **CVE** number, such as CVE-2021-44228, the Log4Shell bug. **CVSS** scores severity from 0 to 10. A score tells you how bad a flaw *could* be, not how likely it is to be used on you. Only a small share, around one in twenty, is ever known to be exploited."
    },
    {
     "h": "Putting them in order",
     "t": "Combine three questions. Is anyone using it? The US agency CISA keeps a list of **known exploited** flaws, and **EPSS** estimates the probability of use in the next 30 days. Is it reachable, for example from the internet? What would be lost? A flaw scored 7 on a public login server, already being exploited, comes before a 9.8 on a machine locked in a laboratory."
    },
    {
     "h": "The cycle",
     "t": "Keep an **inventory**, since you cannot patch what you have forgotten. Scan regularly. Rank. Test the update on a few machines. Deploy it, with a way back. Check again that it is truly gone. If no patch exists, a **zero-day**, reduce exposure: turn off the feature, block the port, watch closely. A software bill of materials lists the components inside your programs, which saved many teams days during Log4Shell."
    }
   ],
   "history": [
    {
     "y": "1999",
     "t": "MITRE launches the CVE list with 321 entries."
    },
    {
     "y": "2003",
     "t": "Microsoft begins monthly Patch Tuesday releases."
    },
    {
     "y": "2005",
     "t": "The first version of CVSS is released."
    },
    {
     "y": "2021",
     "t": "Log4Shell affects a logging library used in countless products."
    }
   ],
   "terms": [
    {
     "t": "CVE",
     "d": "A public identifier for a specific vulnerability."
    },
    {
     "t": "CVSS",
     "d": "A 0 to 10 scale that describes how severe a vulnerability is."
    },
    {
     "t": "Zero-day",
     "d": "A flaw being used, or made public, before a fix is available."
    },
    {
     "t": "Patch",
     "d": "An update that corrects a flaw."
    }
   ],
   "check": [
    {
     "q": "Why does the inventory come first?",
     "a": "Unknown systems are never patched, and attackers often find them before you do."
    },
    {
     "q": "What can you do when no patch exists?",
     "a": "Reduce exposure by disabling features, restricting access and increasing monitoring until a fix arrives."
    }
   ],
   "quiz": [
    {
     "q": "What does a CVSS score describe?",
     "a": "Severity",
     "w": [
      "Exact probability of attack",
      "The price of a fix",
      "The age of a system"
     ],
     "why": "Likelihood needs other sources such as EPSS or exploited lists."
    },
    {
     "q": "Which should be fixed first?",
     "a": "An exploited flaw on a public server",
     "w": [
      "A 9.8 on an isolated lab machine",
      "The newest CVE",
      "The one with the longest name"
     ],
     "why": "Active use and exposure outweigh the raw score."
    },
    {
     "q": "A zero-day is a flaw",
     "a": "with no fix available when it is used or revealed",
     "w": [
      "with a score of zero",
      "that lasts one day",
      "that was fixed on the very day it was reported"
     ],
     "why": "Defenders have had zero days to patch."
    },
    {
     "q": "Why test a patch on a few machines first?",
     "a": "Updates can break things",
     "w": [
      "It is required by CVE",
      "It makes the patch stronger",
      "To delay it"
     ],
     "why": "A small trial avoids a large outage."
    },
    {
     "q": "A software bill of materials is",
     "a": "a list of components inside a program",
     "w": [
      "an invoice for software",
      "the price list for a program's licences",
      "a type of malware"
     ],
     "why": "It lets you search for an affected library quickly."
    }
   ],
   "practice": [
    {
     "q": "A flaw scores 9.0, has an EPSS of 0.2%, and sits behind two firewalls. Another scores 6.8, is on the known-exploited list and faces the internet. Which comes first?",
     "a": "The second. It is being used by attackers and they can reach it."
    },
    {
     "q": "Your router's maker stopped updates two years ago. What do you do?",
     "a": "Replace it. Until then, turn off remote administration and unneeded features."
    }
   ],
   "scene": {
    "n": [
     [
      "n",
      "scroll",
      0.4,
      0,
      "New flaws",
      "Over a hundred every day."
     ],
     [
      "i",
      "list",
      3.6,
      1.7,
      "Inventory",
      "What you own and which version."
     ],
     [
      "r",
      "scale",
      6.8,
      0,
      "Ranking",
      "Exploited? Reachable? Costly?"
     ],
     [
      "t",
      "laptop",
      6.8,
      3.4,
      "Trial group",
      "Ten machines go first."
     ],
     [
      "a",
      "server",
      10,
      1.7,
      "All systems",
      "Patched and checked."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "n",
        "t": "i",
        "k": "open",
        "l": "CVE"
       }
      ],
      "Does it affect us?",
      "Without a list of what you run, this question has no answer."
     ],
     [
      [
       {
        "f": "i",
        "t": "r",
        "k": "open",
        "l": "4 matches"
       }
      ],
      "What comes first?",
      "A flaw in active use on a public server beats a higher score in a sealed lab."
     ],
     [
      [
       {
        "f": "r",
        "t": "t",
        "k": "open",
        "l": "patch B"
       }
      ],
      "Try it small",
      "Ten machines take the update. Nothing breaks."
     ],
     [
      [
       {
        "f": "t",
        "t": "a",
        "k": "open",
        "l": "deploy"
       },
       {
        "f": "a",
        "t": "i",
        "k": "open",
        "l": "verified"
       }
      ],
      "Everywhere, then check",
      "Scan again. An update that failed silently is still a hole."
     ]
    ]
   },
   "intro": "More than 100 new software flaws are published every day. No organisation can fix them all at once, and trying to do so in the order they arrive is a sure way to miss the important one. // Vulnerability management is the routine of knowing what you have, deciding what matters and proving that it was fixed.",
   "obj": [
    "Read a CVE entry",
    "Prioritise using severity, likelihood and exposure",
    "Describe a patching cycle"
   ],
   "code": {
    "h": "Which one first?",
    "t": "flaw   CVSS   exploited now?   internet facing?   system          order\nA      9.8    no               no                 test lab        3\nB      7.5    yes              yes                login gateway   1\nC      8.1    no               yes                shop website    2\nD      5.0    no               no                 meeting screen  4"
   },
   "demo": {
    "h": "Patch your own estate",
    "s": [
     "List every device at home that connects to a network, including the router and TV",
     "Find the software version of each",
     "Look for a pending update and note its date",
     "Turn on automatic updates where possible",
     "Mark any device whose maker no longer supplies updates and plan to replace or isolate it"
    ]
   },
   "apps": [
    "Hospitals schedule updates around patient care",
    "Car makers send security fixes over the air",
    "App developers use tools that warn about vulnerable libraries"
   ],
   "summary": "Thousands of flaws appear, and only some matter to you. A good inventory, ranking by real exploitation and exposure, and verified patching keep the list under control.",
   "take": [
    "Severity is not the same as urgency",
    "You cannot patch what you do not know",
    "Check that the fix actually worked"
   ],
   "reading": [
    "CISA, Known Exploited Vulnerabilities Catalog",
    "FIRST, EPSS and CVSS documentation",
    "NIST SP 800-40, Guide to Enterprise Patch Management"
   ],
   "words": 814,
   "mins": 10
  },
  {
   "n": 65,
   "title": "Ethical Hacking",
   "desc": "Authorised testing, the law and responsible disclosure.",
   "keys": "ethical hacking, bug bounty, disclosure, scope, IT Act, permission",
   "lab": null,
   "related": [
    66,
    64,
    46
   ],
   "sections": [
    {
     "h": "Permission in writing",
     "t": "In India, section 43 of the Information Technology Act covers access without the owner's permission, and section 66 makes it a crime when done dishonestly or fraudulently. Other countries have similar laws. Good intentions are not a licence. Written authorisation should name the systems, the dates, the methods allowed and a contact for emergencies. Anything outside that list is out of **scope**."
    },
    {
     "h": "The mindset",
     "t": "Testers ask what a designer assumed. What if the number is negative? What if step three comes before step two? What if I ask for someone else's file? They keep notes, stop when they have shown a problem, avoid touching personal data and clean up afterwards. Proving that a door opens does not require taking anything from the room."
    },
    {
     "h": "Telling people",
     "t": "In **coordinated disclosure** you report privately, give the owner reasonable time, often 90 days, and publish later so others can learn. Many companies post a policy or run a **bug bounty** that pays for valid reports. CERT-In accepts reports in India. If there is no policy, do not test. You may still report something you came across by accident, politely and without demanding money, since demands can look like extortion."
    }
   ],
   "history": [
    {
     "y": "1983",
     "t": "A group of teenagers called the 414s is caught entering US systems, prompting new laws."
    },
    {
     "y": "1995",
     "t": "Netscape launches an early bug bounty programme."
    },
    {
     "y": "2000",
     "t": "India passes the Information Technology Act."
    },
    {
     "y": "2012",
     "t": "HackerOne is founded to connect researchers with companies."
    }
   ],
   "terms": [
    {
     "t": "Authorisation",
     "d": "Explicit permission from the owner to test specified systems."
    },
    {
     "t": "Scope",
     "d": "The systems, methods and dates covered by that permission."
    },
    {
     "t": "Coordinated disclosure",
     "d": "Reporting privately and allowing time for a fix before publishing."
    },
    {
     "t": "Bug bounty",
     "d": "A programme that pays for valid vulnerability reports."
    }
   ],
   "check": [
    {
     "q": "Is it legal to scan a stranger's website to help them?",
     "a": "Without permission it may be an offence. Look for a published policy, or do not test."
    },
    {
     "q": "Why stop at the first proof?",
     "a": "The goal is to show the weakness. Going further risks harm and exposes personal data."
    }
   ],
   "quiz": [
    {
     "q": "What separates ethical hacking from crime?",
     "a": "Permission from the owner",
     "w": [
      "Using only tools that are free to download",
      "The time of day",
      "The level of skill"
     ],
     "why": "The same action is lawful or not depending on authorisation."
    },
    {
     "q": "A tester finds an interesting server not listed in the contract. They should",
     "a": "leave it alone and ask",
     "w": [
      "test it quickly",
      "publish it",
      "assume it is included"
     ],
     "why": "Anything not listed is out of scope."
    },
    {
     "q": "In coordinated disclosure, what happens first?",
     "a": "A private report to the owner",
     "w": [
      "A post on social media",
      "A sale to a broker",
      "A public warning to all of the users"
     ],
     "why": "The owner gets time to fix it."
    },
    {
     "q": "Which belongs in a good report?",
     "a": "Clear steps to reproduce the problem",
     "w": [
      "Copies of customer data",
      "Copies of the customer data you could reach",
      "A guess about who is to blame"
     ],
     "why": "The owner must be able to confirm the flaw."
    },
    {
     "q": "Where may a beginner practise freely?",
     "a": "A deliberately vulnerable training lab",
     "w": [
      "A school's live marks server",
      "A small business that has no security policy",
      "Any government site"
     ],
     "why": "Such labs exist for this purpose."
    }
   ],
   "practice": [
    {
     "q": "A company's policy covers www.shop.example only. You notice a problem at admin.shop.example. What do you do?",
     "a": "Do not test it. Mention that you noticed the address and ask whether it can be added to the scope."
    },
    {
     "q": "Rewrite: Pay me 50,000 or I will publish your bug.",
     "a": "I found a possible security issue and would like to report it. Could you tell me the right contact or your disclosure policy?"
    }
   ],
   "scene": {
    "n": [
     [
      "o",
      "person",
      0.4,
      0,
      "Owner",
      "Decides what may be tested."
     ],
     [
      "c",
      "signed",
      5,
      0,
      "Written scope",
      "Systems, dates, methods, contact."
     ],
     [
      "t",
      "woman",
      9.6,
      0,
      "Tester",
      "Thinks like an attacker, works for the owner."
     ],
     [
      "s",
      "server",
      5,
      2.4,
      "Test system",
      "Listed in the scope."
     ],
     [
      "x",
      "server",
      9.6,
      3.4,
      "Other system",
      "Not listed."
     ],
     [
      "r",
      "doc",
      0.4,
      3.4,
      "Report",
      "Private, clear and repeatable."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "o",
        "t": "c",
        "k": "open",
        "l": "signs"
       },
       {
        "f": "c",
        "t": "t",
        "k": "open",
        "l": "permission"
       }
      ],
      "First, paper",
      "Nothing begins until the owner has agreed in writing."
     ],
     [
      [
       {
        "f": "t",
        "t": "s",
        "k": "open",
        "l": "what if?"
       }
      ],
      "Test the assumptions",
      "She uses her own test accounts and stops once the flaw is shown."
     ],
     [
      [
       {
        "f": "t",
        "t": "x",
        "k": "bad",
        "l": "out of scope"
       }
      ],
      "The line",
      "It may be vulnerable too. Without permission, touching it could be a crime."
     ],
     [
      [
       {
        "f": "t",
        "t": "r",
        "k": "open",
        "l": "steps"
       },
       {
        "f": "r",
        "t": "o",
        "k": "open",
        "l": "report"
       }
      ],
      "Hand it over",
      "The owner can repeat the problem, fix it and then thank her publicly."
     ]
    ]
   },
   "intro": "Two people try the same door handle at midnight. One is a burglar. The other is a guard hired to check the locks. Their hands do the same thing. **Permission** is the whole difference. // Ethical hackers use an attacker's eye to help defenders. This chapter is about the rules, the mindset and how to begin without harming anyone or breaking the law.",
   "obj": [
    "Define authorisation and scope",
    "Report a flaw responsibly",
    "Choose legal places to practise"
   ],
   "code": {
    "h": "A useful report",
    "t": "Title:     Any logged-in user can view other users' invoices\nWhere:     https://shop.example/invoice?id=...\nSteps:     1. Log in as test user A\n           2. Open own invoice, note the id\n           3. Change the id to one owned by test user B\nResult:    B's invoice is shown\nImpact:    Names and addresses of all customers could be read\nFix idea:  Check ownership on the server for each request\nI used only my own two test accounts and kept no data."
   },
   "demo": {
    "h": "Practise legally",
    "s": [
     "Choose a training site made for this, such as OverTheWire, PortSwigger Web Security Academy or an OWASP Juice Shop on your own computer",
     "Read its rules first",
     "Solve one beginner exercise",
     "Write a report using the format above, as if for the owner",
     "Ask someone to follow your steps and see whether they reach the same result"
    ]
   },
   "apps": [
    "Banks hire testers every year",
    "Governments run invited programmes to test public services",
    "Many security careers start from training labs and small bounties"
   ],
   "summary": "Ethical hacking is attack thinking in the service of the owner, inside written limits. Permission, restraint and clear private reporting make it lawful and useful.",
   "take": [
    "No permission, no testing",
    "Stay within the scope and touch as little as possible",
    "Report privately and clearly"
   ],
   "reading": [
    "Information Technology Act, 2000, sections 43 and 66",
    "ISO/IEC 29147, Vulnerability disclosure",
    "OWASP Web Security Testing Guide"
   ],
   "words": 877,
   "mins": 11
  },
  {
   "n": 66,
   "title": "Penetration Testing",
   "desc": "The stages of a professional assessment, from planning to retest.",
   "keys": "pentest, reconnaissance, red team, rules of engagement, methodology, retest",
   "lab": null,
   "related": [
    65,
    64,
    62
   ],
   "sections": [
    {
     "h": "The stages",
     "t": "*Planning* sets goals, scope and rules of engagement. *Reconnaissance* gathers public information, such as addresses and job adverts that name the software in use. *Discovery* maps services and likely flaws. *Exploitation* confirms a few, carefully. *Post-exploitation* asks what an intruder could reach from there. *Reporting* explains and ranks. *Retesting* checks the fixes."
    },
    {
     "h": "How much to tell the tester",
     "t": "In **black box** testing the tester starts knowing nothing, which is realistic and slow. **White box** gives design documents and code, which finds more flaws for the same money. **Grey box** sits between, often with an ordinary user account. A **red team** exercise is different again: a long, quiet attempt at one goal, which mainly tests whether defenders notice."
    },
    {
     "h": "Limits and value",
     "t": "A test is a photograph on one day. It covers what was in scope in the time allowed, and a clean report does not mean safety. The best reports begin with a page for managers, link each finding to a business effect, give steps to repeat it and suggest a practical fix. Patterns matter more than single bugs: ten missing permission checks mean the design needs a central check."
    }
   ],
   "history": [
    {
     "y": "1967",
     "t": "US computer security specialists, including Willis Ware, discuss penetration of shared systems."
    },
    {
     "y": "1971",
     "t": "James Anderson works on tiger team methods for the US Air Force, reported in 1972."
    },
    {
     "y": "2003",
     "t": "The first OWASP Top 10 is published."
    },
    {
     "y": "2009",
     "t": "The Penetration Testing Execution Standard project begins."
    }
   ],
   "terms": [
    {
     "t": "Penetration test",
     "d": "An authorised attempt to exploit weaknesses in order to show their real effect."
    },
    {
     "t": "Reconnaissance",
     "d": "Collecting information about a target before testing."
    },
    {
     "t": "Rules of engagement",
     "d": "The agreed limits, methods and contacts for a test."
    },
    {
     "t": "Red team",
     "d": "A group that imitates a determined attacker to test detection and response."
    }
   ],
   "check": [
    {
     "q": "Why might white box testing give better value?",
     "a": "Testers spend time finding flaws and not rediscovering facts that the owner already knows."
    },
    {
     "q": "What does a clean report prove?",
     "a": "Only that these testers found nothing serious in that scope and time."
    }
   ],
   "quiz": [
    {
     "q": "What is the main product of a penetration test?",
     "a": "A report that leads to fixes",
     "w": [
      "A list of stolen passwords",
      "A new firewall",
      "A certificate of perfect security"
     ],
     "why": "The value lies in what gets repaired."
    },
    {
     "q": "Which stage comes first?",
     "a": "Planning and scope",
     "w": [
      "Exploitation",
      "Reporting",
      "Reconnaissance"
     ],
     "why": "Without agreed limits nothing else is lawful."
    },
    {
     "q": "A red team exercise mainly tests",
     "a": "detection and response",
     "w": [
      "typing speed",
      "code style",
      "licence compliance"
     ],
     "why": "It asks whether defenders notice a quiet intruder."
    },
    {
     "q": "Black box testing means the tester",
     "a": "starts with no inside knowledge",
     "w": [
      "receives the source code in advance",
      "has the source code",
      "uses black hardware"
     ],
     "why": "It copies an outsider's position."
    },
    {
     "q": "Ten similar findings in a report suggest",
     "a": "a design problem worth fixing centrally",
     "w": [
      "ten careless testers",
      "the scope was too small",
      "that the testers repeated themselves"
     ],
     "why": "Repairing the pattern prevents the eleventh."
    }
   ],
   "practice": [
    {
     "q": "Put in order: retest, reconnaissance, report, exploitation, planning.",
     "a": "Planning, reconnaissance, exploitation, report, retest."
    },
    {
     "q": "A finding says: XSS on search page, high. What is missing for the owner?",
     "a": "Steps to repeat it, what an attacker could gain, which users are affected and how to fix it."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "doc",
      0.4,
      0,
      "Plan",
      "Goal, scope, dates."
     ],
     [
      "r",
      "eye",
      3.4,
      1.7,
      "Reconnaissance",
      "What is already public?"
     ],
     [
      "x",
      "server",
      6.6,
      0,
      "Test system",
      "Agreed target."
     ],
     [
      "g",
      "data",
      10,
      1.7,
      "The goal",
      "Can customer records be reached?"
     ],
     [
      "f",
      "signed",
      5,
      3.7,
      "Report",
      "Story, evidence, fixes."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "r",
        "k": "open",
        "l": "scope"
       }
      ],
      "Agree, then look",
      "Public pages, addresses and job adverts already say a lot."
     ],
     [
      [
       {
        "f": "r",
        "t": "x",
        "k": "bad",
        "l": "test account"
       }
      ],
      "Confirm a weakness",
      "A missing permission check lets the tester see another test user's page."
     ],
     [
      [
       {
        "f": "x",
        "t": "g",
        "k": "bad",
        "l": "how far?"
       }
      ],
      "Follow it to the goal",
      "The same flaw would open every customer record. That is the finding that matters."
     ],
     [
      [
       {
        "f": "g",
        "t": "f",
        "k": "open",
        "l": "evidence"
       },
       {
        "f": "f",
        "t": "x",
        "k": "open",
        "l": "fix"
       },
       {
        "f": "p",
        "t": "x",
        "k": "open",
        "l": "retest"
       }
      ],
      "Report and retest",
      "The owner repairs it and the tester checks that the door is really shut."
     ]
    ]
   },
   "intro": "A vulnerability scan tells you which windows are unlocked. A **penetration test** has someone climb through one, with permission, to see whether the safe can be reached. It turns a list of weaknesses into a story about consequences. // The product is not the break-in. It is the report, and the fixes that follow.",
   "obj": [
    "List the stages of a test",
    "Compare black, grey and white box testing",
    "Judge the quality of a report"
   ],
   "code": {
    "h": "Rules of engagement, one page",
    "t": "Goal:       can an outsider reach customer records?\nIn scope:   www.shop.example, api.shop.example\nExcluded:   payment provider, staff phones, denial of service\nDates:      6 to 17 July, 10:00 to 18:00 IST\nAccounts:   two test customers supplied\nData:       no real records copied, screenshots redacted\nEmergency:  duty manager's phone number, code word FALCON"
   },
   "demo": {
    "h": "Assess a building, not a computer",
    "s": [
     "With the owner's permission, choose a small building such as your home",
     "Plan: write a goal, limits and a time",
     "Observe from outside and list what a visitor could learn",
     "Walk through and note weak points without forcing anything",
     "Write a one-page report with the three most important fixes, then check a week later"
    ]
   },
   "apps": [
    "Card payment rules require regular testing",
    "New banking apps are tested before launch",
    "Buyers of a company may ask for its latest test report"
   ],
   "summary": "A penetration test follows agreed stages to show what weaknesses mean in practice. Its worth depends on clear scope, honest limits, a readable report and a retest.",
   "take": [
    "Plan and permission come first",
    "A test is a snapshot and not a guarantee",
    "Fix patterns, then retest"
   ],
   "reading": [
    "NIST SP 800-115, Technical Guide to Information Security Testing",
    "Penetration Testing Execution Standard",
    "OWASP Web Security Testing Guide"
   ],
   "words": 782,
   "mins": 10
  },
  {
   "n": 67,
   "title": "Public Key Infrastructure",
   "desc": "Running trust as a service: roots, issuing, renewal and revocation.",
   "keys": "PKI, CA hierarchy, HSM, key ceremony, revocation, certificate lifecycle",
   "lab": null,
   "related": [
    36,
    37,
    29
   ],
   "sections": [
    {
     "h": "The hierarchy",
     "t": "A **root** authority signs only a few **issuing** authorities, then goes back into a safe. The issuing authorities do the daily work. A *registration* function checks who is asking. If an issuing key is compromised, the root revokes that one and signs another, and no device in the field needs a new root."
    },
    {
     "h": "Hardware and ceremony",
     "t": "Root keys live in a **hardware security module**, a device that signs on request and never lets the key out. The key is created in a **key ceremony**: a written script, witnesses, cameras and several people who each hold part of the power to unlock it. It looks theatrical. Its purpose is evidence, so that years later nobody can claim that a copy was quietly made."
    },
    {
     "h": "The life of a certificate",
     "t": "Request, check, issue, install, monitor, renew, revoke. The stage that hurts most organisations is *renew*. Forgotten certificates have taken down phone networks, conference services and government sites. An inventory and automatic renewal fix that. For **revocation**, an authority publishes signed lists or answers status queries, but very short lifetimes are often more dependable. Private PKIs also give identities to laptops, printers and services inside a company."
    }
   ],
   "history": [
    {
     "y": "1988",
     "t": "X.509 defines the certificate format still used."
    },
    {
     "y": "2000",
     "t": "India's Controller of Certifying Authorities is set up under the IT Act."
    },
    {
     "y": "2018",
     "t": "An expired certificate in Ericsson software cuts mobile service for millions in the UK and elsewhere."
    },
    {
     "y": "2020",
     "t": "Microsoft Teams goes down for hours after a certificate expires."
    }
   ],
   "terms": [
    {
     "t": "Public key infrastructure",
     "d": "The people, policies, hardware and software that manage keys and certificates."
    },
    {
     "t": "Hardware security module",
     "d": "A tamper-resistant device that uses keys without revealing them."
    },
    {
     "t": "Key ceremony",
     "d": "A scripted and witnessed procedure for creating or using a critical key."
    },
    {
     "t": "Certificate lifecycle",
     "d": "The stages from request through renewal or revocation."
    }
   ],
   "check": [
    {
     "q": "Why keep the root offline?",
     "a": "It is used rarely, and a compromise would force every device that trusts it to change."
    },
    {
     "q": "Why do short lifetimes reduce the need for revocation?",
     "a": "A bad certificate soon expires on its own, even if nobody checks the status lists."
    }
   ],
   "quiz": [
    {
     "q": "What does an HSM guarantee?",
     "a": "The key can be used but not copied out",
     "w": [
      "Certificates never expire",
      "The website is honest",
      "Every certificate it signs belongs to an honest site"
     ],
     "why": "Signing happens inside the device."
    },
    {
     "q": "Which stage most often causes outages?",
     "a": "Renewal",
     "w": [
      "Creation of the root",
      "Choosing the algorithm",
      "Naming the authority"
     ],
     "why": "Certificates expire silently if nobody tracks them."
    },
    {
     "q": "Why have witnesses at a key ceremony?",
     "a": "To provide evidence that no copy was made",
     "w": [
      "To make sure that the key is long enough",
      "To choose the key",
      "To reduce cost"
     ],
     "why": "Trust in the root depends on being able to show how it was handled."
    },
    {
     "q": "If an issuing authority is compromised, you",
     "a": "revoke it and create another under the root",
     "w": [
      "replace the root everywhere",
      "delete the internet",
      "wait for its certificates to expire naturally"
     ],
     "why": "The hierarchy exists for this purpose."
    },
    {
     "q": "A private PKI is useful for",
     "a": "identifying a company's own devices and services",
     "w": [
      "public shopping sites",
      "replacing DNS",
      "proving a public shop's identity to all browsers"
     ],
     "why": "Public browsers do not trust it unless its root is installed."
    }
   ],
   "practice": [
    {
     "q": "A company has 400 certificates and renews them by hand each year at 20 minutes each. How many hours is that, and what happens if lifetimes fall to 47 days?",
     "a": "400 × 20 = 8,000 minutes, or about 133 hours. With 47-day certificates renewed at least eight times a year it would pass 1,000 hours, so automation is needed."
    },
    {
     "q": "A manager wants the root key on a laptop for convenience. Give two reasons against it.",
     "a": "Malware or theft could copy it, and every certificate below it would be untrustworthy. There would also be no evidence of who had used it."
    }
   ],
   "scene": {
    "n": [
     [
      "r",
      "shield",
      5,
      0,
      "Root authority",
      "Offline in a safe. Used about once a year."
     ],
     [
      "a",
      "signed",
      1.6,
      1.8,
      "Issuing CA 1",
      "Web servers and laptops."
     ],
     [
      "b",
      "signed",
      8.4,
      1.8,
      "Issuing CA 2",
      "Printers, cameras and services."
     ],
     [
      "w",
      "server",
      1.6,
      3.8,
      "Web server",
      "Certificate renewed automatically."
     ],
     [
      "p",
      "gear",
      8.4,
      3.8,
      "Devices",
      "Thirty-day certificates."
     ],
     [
      "h",
      "chip",
      5,
      2.9,
      "HSM",
      "Signs without releasing the key."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "r",
        "t": "a",
        "k": "key",
        "l": "signs"
       },
       {
        "f": "r",
        "t": "b",
        "k": "key",
        "l": "signs"
       }
      ],
      "From the safe",
      "In a witnessed ceremony the root signs two issuing authorities. Then it goes back to the safe."
     ],
     [
      [
       {
        "f": "h",
        "t": "a",
        "k": "key",
        "l": "sign inside"
       },
       {
        "f": "a",
        "t": "w",
        "k": "open",
        "l": "90 days"
       }
      ],
      "Daily work",
      "The issuing key stays inside its hardware module and signs requests."
     ],
     [
      [
       {
        "f": "w",
        "t": "a",
        "k": "open",
        "l": "renew"
       },
       {
        "f": "a",
        "t": "w",
        "k": "open",
        "l": "new one"
       }
      ],
      "Before it runs out",
      "Software renews at day 60. Nobody has to remember."
     ],
     [
      [
       {
        "f": "b",
        "t": "p",
        "k": "bad",
        "l": "compromised"
       },
       {
        "f": "r",
        "t": "b",
        "k": "key",
        "l": "replaced"
       }
      ],
      "Contain the damage",
      "If one issuing authority is lost, the root replaces that branch. The other carries on."
     ]
    ]
   },
   "intro": "Chapters 36 and 37 looked at certificates from the visitor's side. Now stand behind the counter. Someone has to create the first key, guard it for twenty years, decide who gets a certificate and react within hours when something goes wrong. // The people, rules, hardware and software that do this are called a **public key infrastructure**, or PKI.",
   "obj": [
    "Draw a two-level certificate hierarchy",
    "Explain a key ceremony",
    "Plan a certificate's life cycle"
   ],
   "code": {
    "h": "A small company's PKI",
    "t": "Example Root CA        offline, in a safe       20 years\n  |- Issuing CA 1      online, in an HSM         5 years\n  |    |- web servers                           90 days, renewed at 60\n  |    |- staff laptops                          1 year, renewed on login\n  |- Issuing CA 2      services and devices      5 years\n       |- printers, cameras, internal APIs      30 days, automatic"
   },
   "demo": {
    "h": "Hold a paper key ceremony",
    "s": [
     "Write a six-digit secret and split it so that no single person knows it: give each of three people two digits",
     "Write a script with numbered steps and roles, including a witness",
     "Seal each part in a signed envelope",
     "Follow the script to rebuild the secret once, with the witness ticking each step",
     "Discuss what happens if one person moves away, and how schemes that need any two of three would help"
    ]
   },
   "apps": [
    "India's eSign and digital signature certificates rest on a national PKI",
    "E-passports use one so that border posts can check foreign chips",
    "Card payment networks certify the chips in bank cards"
   ],
   "summary": "PKI is the discipline of running certificates over decades. An offline root, protected hardware, witnessed procedures and automatic renewal keep trust in place when people and systems change.",
   "take": [
    "Keep the root offline",
    "Evidence matters as much as secrecy",
    "Automate renewal before lifetimes shrink"
   ],
   "reading": [
    "NIST SP 800-57, Recommendation for Key Management",
    "RFC 3647, Certificate Policy and Practices Framework",
    "IANA, DNSSEC root key signing ceremonies (public recordings)"
   ],
   "words": 943,
   "mins": 11
  },
  {
   "n": 68,
   "title": "Power Grid Security",
   "desc": "Protecting the systems that keep the lights on.",
   "keys": "SCADA, ICS, OT, Stuxnet, Ukraine, air gap, Purdue model, grid",
   "lab": null,
   "related": [
    62,
    63,
    70
   ],
   "sections": [
    {
     "h": "A different kind of network",
     "t": "In a grid, sensors report voltage and current, controllers act on them, and operators supervise through **SCADA** software. In an office, confidentiality often comes first. Here **safety and availability** come first. Equipment lasts 20 to 30 years, cannot be restarted at will, and many of its protocols carry commands with no check on who sent them."
    },
    {
     "h": "What happened",
     "t": "**Stuxnet**, found in 2010, altered the speed of centrifuges at an Iranian site while showing operators normal readings. In Ukraine the intruders began with phishing emails months earlier, stole remote access logins, then opened breakers, wiped computers and flooded the phone line. Crews restored power within hours by driving to substations and *working the switches by hand*."
    },
    {
     "h": "Protection",
     "t": "Separate the office from the control network with a guarded zone between them. Where commands need only go one way, use a **data diode**, hardware that physically cannot send traffic back. Require a second factor for remote access and remove it when it is not needed. Watch for unusual commands. Keep the ability to operate manually, and practise it. India's NCIIPC guides the protection of critical systems, with sector teams for power."
    }
   ],
   "history": [
    {
     "y": "2003",
     "t": "A software fault helps a blackout spread to about 50 million people in the US and Canada."
    },
    {
     "y": "2010",
     "t": "Stuxnet is discovered."
    },
    {
     "y": "2014",
     "t": "India's National Critical Information Infrastructure Protection Centre is notified."
    },
    {
     "y": "2015",
     "t": "A cyberattack cuts power in Ukraine, followed by a second one near Kyiv in 2016."
    }
   ],
   "terms": [
    {
     "t": "SCADA",
     "d": "Software for supervising and controlling equipment spread over a wide area."
    },
    {
     "t": "Operational technology",
     "d": "Hardware and software that monitors or controls physical processes."
    },
    {
     "t": "Data diode",
     "d": "A device that lets data travel in one direction only."
    },
    {
     "t": "Air gap",
     "d": "Physical separation between a system and other networks."
    }
   ],
   "check": [
    {
     "q": "Why can a power utility not simply patch everything on the day of release?",
     "a": "Restarting a controller can interrupt supply or safety, so updates are tested and planned for maintenance windows."
    },
    {
     "q": "Is an air gap enough?",
     "a": "No. USB sticks, laptops of contractors and forgotten modems have crossed such gaps, as Stuxnet showed."
    }
   ],
   "quiz": [
    {
     "q": "What usually comes first in a grid control system?",
     "a": "Safety and availability",
     "w": [
      "Secrecy of the readings",
      "Low cost of software",
      "Fast email"
     ],
     "why": "A wrong or missing command can injure people."
    },
    {
     "q": "How did the 2015 attack in Ukraine begin?",
     "a": "Phishing emails months before",
     "w": [
      "A lightning strike",
      "A stolen generator",
      "A fire at one of the substations"
     ],
     "why": "The attackers used the time to steal logins and learn the system."
    },
    {
     "q": "What does a data diode do?",
     "a": "Allows traffic in one direction only",
     "w": [
      "Encrypts voltage",
      "Turns alternating current into direct current",
      "Speeds up the network"
     ],
     "why": "It is enforced by hardware."
    },
    {
     "q": "What restored power in Ukraine within hours?",
     "a": "Manual operation at substations",
     "w": [
      "Reinstalling the control software",
      "A new antivirus",
      "A quantum computer"
     ],
     "why": "Staff could still work the switches by hand."
    },
    {
     "q": "What did Stuxnet show operators during its attack?",
     "a": "Normal readings",
     "w": [
      "Error messages",
      "A ransom note",
      "Nothing at all"
     ],
     "why": "Recorded values hid the true state of the machines."
    }
   ],
   "practice": [
    {
     "q": "An engineer wants to check turbine data from home. Suggest a safe design.",
     "a": "Copy the data outward through a data diode to a server in the guarded zone and let the engineer read that copy, with a second factor. No path leads back to the turbine."
    },
    {
     "q": "Give two reasons to keep paper diagrams and hand-operated switches.",
     "a": "Screens may be wiped or may lie, and crews can restore supply without the network."
    }
   ],
   "scene": {
    "n": [
     [
      "o",
      "laptop",
      0.4,
      0,
      "Office",
      "Email, billing, visitors."
     ],
     [
      "z",
      "wall",
      3.4,
      1.7,
      "Guarded zone",
      "The only meeting point."
     ],
     [
      "c",
      "gear",
      6.4,
      0,
      "Control room",
      "Operator screens."
     ],
     [
      "g",
      "pylon",
      9.8,
      1.7,
      "Substation",
      "Breakers that open and close."
     ],
     [
      "h",
      "crowd",
      9.8,
      3.8,
      "Homes",
      "Need power in winter."
     ],
     [
      "e",
      "person",
      5.4,
      3.8,
      "Crew",
      "Can work the switches by hand."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c",
        "t": "g",
        "k": "open",
        "l": "close breaker"
       },
       {
        "f": "g",
        "t": "h",
        "k": "open",
        "l": "power"
       }
      ],
      "Normal days",
      "Operators send commands and power flows. Many of the old protocols never ask who is speaking."
     ],
     [
      [
       {
        "f": "o",
        "t": "z",
        "k": "bad",
        "l": "stolen login"
       },
       {
        "f": "z",
        "t": "c",
        "k": "bad",
        "l": "remote access"
       }
      ],
      "The long way in",
      "An email opened months ago in the office leads step by step to the control room."
     ],
     [
      [
       {
        "f": "c",
        "t": "g",
        "k": "bad",
        "l": "open breaker"
       },
       {
        "f": "g",
        "t": "h",
        "k": "bad",
        "l": "dark"
       }
      ],
      "Lights out",
      "The intruder uses the operators' own screens."
     ],
     [
      [
       {
        "f": "e",
        "t": "g",
        "k": "open",
        "l": "by hand"
       },
       {
        "f": "g",
        "t": "h",
        "k": "open",
        "l": "power"
       }
      ],
      "The way back",
      "Crews drive out and close the breakers. Proper zones would have stopped the second step."
     ]
    ]
   },
   "intro": "On 23 December 2015 operators in western Ukraine watched their own mouse pointers move across the screen and open circuit breakers, one after another. About 230,000 people lost power in winter. It was the first publicly confirmed blackout caused by a cyberattack. // Power, water and rail run on control systems built for reliability over decades, long before anyone imagined strangers on the network.",
   "obj": [
    "Explain how control networks differ from office networks",
    "Describe lessons from known attacks",
    "Sketch layered protection for a grid"
   ],
   "code": {
    "h": "Zones from office to machine",
    "t": "level 4   office: email, billing\n------    guarded zone: data copies, update server, jump host\nlevel 3   site operations: planning, history\nlevel 2   supervision: operator screens, SCADA\nlevel 1   control: controllers that open and close breakers\nlevel 0   process: transformers, lines, turbines\nrule: no level talks to one that is not its neighbour"
   },
   "demo": {
    "h": "Run a tabletop exercise",
    "s": [
     "Gather three or four people and give roles: operator, engineer, manager, press officer",
     "Read out: a breaker opens and nobody touched it",
     "Each says what they would do in the next five minutes",
     "Add a twist every few minutes, such as phones failing or a news call",
     "List what you lacked: a number, a key, a paper diagram"
    ]
   },
   "apps": [
    "Water plants and railways use the same zones",
    "Hospitals protect building controls and medical devices similarly",
    "Homes with solar inverters are becoming small parts of the grid that need updates too"
   ],
   "summary": "Industrial systems put safety and continuity first and often trust every command. Zones, one-way links, guarded remote access and practised manual control make attacks harder and recovery faster.",
   "take": [
    "Office and control networks need a guarded gap",
    "Attackers often prepare for months",
    "The ability to work by hand is a security control"
   ],
   "reading": [
    "Countdown to Zero Day by Kim Zetter",
    "E-ISAC and SANS, Analysis of the Cyber Attack on the Ukrainian Power Grid, 2016",
    "NIST SP 800-82, Guide to Operational Technology Security"
   ],
   "words": 887,
   "mins": 11
  },
  {
   "n": 69,
   "title": "Cloud Security",
   "desc": "Shared responsibility, identity and the settings that leak data.",
   "keys": "cloud, shared responsibility, IAM, S3 bucket, misconfiguration, KMS, encryption at rest",
   "lab": null,
   "related": [
    46,
    61,
    42
   ],
   "sections": [
    {
     "h": "Who looks after what",
     "t": "The provider secures the buildings, hardware and base software. You secure your data, your accounts, your settings and your own code. The line moves with the service. If you rent a bare virtual machine, you patch its operating system. If you use a finished service such as webmail, you still control who has access and what is shared."
    },
    {
     "h": "Identity is the new wall",
     "t": "There is no office door around a cloud account, so **identity** does the work of a wall. Protect the root account with a hardware key and do not use it daily. Give people and programs roles with narrow permissions and short-lived credentials. Never put access keys in code. Bots scan public code sites and use leaked keys within minutes, often to run up large bills by mining coins."
    },
    {
     "h": "Settings that leak",
     "t": "Common errors are storage open to the public, databases reachable from the internet, permissions of `*` and logging switched off. Providers encrypt data **at rest** by default, but that does not help if anyone can ask the service to read it for them. Use **infrastructure as code** so that settings are reviewed like software, and scan for drift. Keep logs in a separate account that intruders cannot erase."
    }
   ],
   "history": [
    {
     "y": "2006",
     "t": "Amazon Web Services launches S3 storage and EC2 servers."
    },
    {
     "y": "2017",
     "t": "Several large data sets are found in cloud storage left open to the public."
    },
    {
     "y": "2019",
     "t": "Capital One loses data on over 100 million people after a misconfigured firewall exposes a powerful role."
    },
    {
     "y": "2021",
     "t": "Researchers find a flaw in Azure Cosmos DB that could have exposed thousands of customers, showing that providers can fail too."
    }
   ],
   "terms": [
    {
     "t": "Shared responsibility",
     "d": "The division of security duties between a cloud provider and its customer."
    },
    {
     "t": "Identity and access management",
     "d": "The system that decides which people and programs may do what."
    },
    {
     "t": "Misconfiguration",
     "d": "An unsafe setting that exposes a system without any software bug."
    },
    {
     "t": "Encryption at rest",
     "d": "Encryption of stored data, as opposed to data moving over a network."
    }
   ],
   "check": [
    {
     "q": "Why does encryption at rest not stop a public storage leak?",
     "a": "The service decrypts the data for anyone who is allowed to read it, and the setting allows everyone."
    },
    {
     "q": "Why should logs be kept in a separate account?",
     "a": "An intruder who controls the main account could otherwise delete the evidence."
    }
   ],
   "quiz": [
    {
     "q": "In the shared model, who sets the permissions on your files?",
     "a": "You, the customer",
     "w": [
      "The provider",
      "The browser",
      "The government"
     ],
     "why": "The provider supplies the controls and you use them."
    },
    {
     "q": "What is the most common cause of cloud leaks?",
     "a": "Misconfiguration and stolen credentials",
     "w": [
      "Broken encryption",
      "Burglary at data centres",
      "Weak encryption used by the providers"
     ],
     "why": "Settings and accounts are the usual way in."
    },
    {
     "q": "What should you do with the root account?",
     "a": "Protect it strongly and rarely use it",
     "w": [
      "Share it with the team",
      "Share it with everyone who may need it",
      "Put its key in the code"
     ],
     "why": "It can do anything, so its loss is the worst case."
    },
    {
     "q": "An access key was pushed to a public code site and deleted a minute later. You should",
     "a": "revoke the key at once",
     "w": [
      "do nothing, since it is deleted",
      "rename the file",
      "wait for the bill"
     ],
     "why": "Bots copy such keys within minutes and history keeps them."
    },
    {
     "q": "Which permission follows least privilege?",
     "a": "Read access to one folder",
     "w": [
      "Full access to everything",
      "Write access for all users",
      "No logging"
     ],
     "why": "It covers only what the program needs."
    }
   ],
   "practice": [
    {
     "q": "A company rents a virtual machine. An old operating system flaw is exploited. Whose job was the patch?",
     "a": "The customer's, because the operating system on a rented machine belongs to their side."
    },
    {
     "q": "Rewrite this policy in words more safely: the website may do anything to all storage.",
     "a": "The website may read files in the public-images folder and nothing else."
    }
   ],
   "scene": {
    "n": [
     [
      "u",
      "person",
      0.4,
      0,
      "Developer",
      "Has a role with narrow permissions."
     ],
     [
      "i",
      "shield",
      4,
      1.5,
      "Identity check",
      "The wall of the cloud."
     ],
     [
      "s",
      "data",
      7.6,
      0,
      "Storage",
      "Encrypted at rest by the provider."
     ],
     [
      "p",
      "plant",
      10,
      2.4,
      "Provider",
      "Guards buildings and machines."
     ],
     [
      "x",
      "spy",
      0.4,
      3.5,
      "Bot",
      "Scans the internet for open doors."
     ],
     [
      "c",
      "doc",
      4.4,
      3.8,
      "Public code",
      "Someone pasted a key here."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "s",
        "k": "open",
        "l": "hardware"
       },
       {
        "f": "p"
       }
      ],
      "The provider's half",
      "Buildings, disks and base software are looked after."
     ],
     [
      [
       {
        "f": "u",
        "t": "i",
        "k": "open",
        "l": "role + key"
       },
       {
        "f": "i",
        "t": "s",
        "k": "open",
        "l": "read reports"
       }
      ],
      "Your half",
      "Each request is checked against a narrow role."
     ],
     [
      [
       {
        "f": "x",
        "t": "s",
        "k": "bad",
        "l": "public?"
       }
      ],
      "A setting left open",
      "If storage is marked public, the service hands files to anyone. Encryption at rest does not help."
     ],
     [
      [
       {
        "f": "c",
        "t": "x",
        "k": "bad",
        "l": "access key"
       },
       {
        "f": "x",
        "t": "i",
        "k": "bad",
        "l": "valid key"
       }
      ],
      "A key in the code",
      "The bot finds the pasted key within minutes, and the check accepts it. Revoke it at once."
     ]
    ]
   },
   "intro": "The cloud is someone else's computer, run by experts who are better at guarding buildings and replacing disks than you are. Yet cloud leaks are in the news every month. The provider's walls usually held. The customer had left a door open. // Knowing which doors are yours is most of cloud security.",
   "obj": [
    "Explain shared responsibility",
    "Protect cloud identities",
    "Recognise common misconfigurations"
   ],
   "code": {
    "h": "Two policies for one program (simplified)",
    "t": "risky:   { \"allow\": \"*\",\n           \"on\":    \"*\" }\n\nbetter:  { \"allow\": [\"storage:read\"],\n           \"on\":    \"reports-bucket/2027/*\",\n           \"if\":    { \"network\": \"office\", \"secondFactor\": true } }"
   },
   "demo": {
    "h": "Check your own cloud",
    "s": [
     "Open your personal cloud drive and find the list of shared files",
     "Remove links set to *anyone with the link* that are no longer needed",
     "Review which apps and devices have access",
     "Turn on a second factor or passkey",
     "Search your own public code, if you have any, for words such as key, secret and password"
    ]
   },
   "apps": [
    "Start-ups rely on providers for physical security they could not afford",
    "Governments define which data may leave the country",
    "Families use the same sharing controls for photos"
   ],
   "summary": "Providers guard the foundations while customers guard identities, data and settings. Strong accounts, narrow roles, reviewed configuration and protected logs prevent most cloud incidents.",
   "take": [
    "Know which side of the line each duty falls on",
    "Identity replaces the office wall",
    "Most leaks are settings and not break-ins"
   ],
   "reading": [
    "NIST SP 800-145, The NIST Definition of Cloud Computing",
    "Cloud Security Alliance, Top Threats reports",
    "Provider documentation on shared responsibility"
   ],
   "words": 884,
   "mins": 11
  },
  {
   "n": 70,
   "title": "Incident Response",
   "desc": "Detecting, containing and recovering, and learning without blame.",
   "keys": "incident response, containment, forensics, playbook, SIEM, post-mortem, CERT-In",
   "lab": null,
   "related": [
    61,
    63,
    68
   ],
   "sections": [
    {
     "h": "The phases",
     "t": "*Prepare*: roles, contacts, tools, practice. *Detect and analyse*: is it real, how wide, how bad? *Contain*: stop the spread. *Eradicate*: remove the intruder and close the way in. *Recover*: restore and watch closely. *Learn*: write down what happened and what will change. The phases overlap, and new facts often send you back a step."
    },
    {
     "h": "Decisions under pressure",
     "t": "Disconnect an infected laptop from the network, but do not switch it off if you can avoid it, since memory holds evidence. Move fast on accounts: end sessions, reset credentials, revoke keys. Do not announce over a system that the intruder may be reading. Keep a **timeline** from the first minute, with who did what and when. One person leads, and another handles communication."
    },
    {
     "h": "Duties and learning",
     "t": "Laws may set deadlines. CERT-In requires many kinds of incident to be reported within six hours of being noticed. The GDPR allows 72 hours for personal data breaches. Tell affected people plainly what happened, what was exposed and what they should do. Afterwards hold a **blameless review**: ask how the system allowed the mistake, not who to punish. People who fear blame hide the next incident."
    }
   ],
   "history": [
    {
     "y": "1988",
     "t": "The CERT Coordination Center is founded after the Morris worm."
    },
    {
     "y": "2004",
     "t": "NIST publishes its first computer security incident handling guide."
    },
    {
     "y": "2017",
     "t": "Maersk rebuilds thousands of servers in about ten days after NotPetya, helped by one surviving copy in Ghana."
    },
    {
     "y": "2022",
     "t": "CERT-In issues directions that require reporting within six hours."
    }
   ],
   "terms": [
    {
     "t": "Containment",
     "d": "Limiting the spread and effect of an incident."
    },
    {
     "t": "Playbook",
     "d": "Prepared steps for a particular kind of incident."
    },
    {
     "t": "Forensics",
     "d": "Collecting and examining evidence without altering it."
    },
    {
     "t": "Blameless review",
     "d": "A study of an incident that looks for causes in the system rather than guilty people."
    }
   ],
   "check": [
    {
     "q": "Why isolate a machine and not switch it off?",
     "a": "Switching off erases memory, which may contain keys, running programs and connections needed to understand the attack."
    },
    {
     "q": "Why use a separate chat during an incident?",
     "a": "The intruder may be reading your normal email and messages."
    }
   ],
   "quiz": [
    {
     "q": "What comes straight after confirming an incident?",
     "a": "Containment",
     "w": [
      "A press party",
      "Recovery",
      "Deleting the logs"
     ],
     "why": "Stop the spread before repairing."
    },
    {
     "q": "What does CERT-In's 2022 direction require for many incidents?",
     "a": "A report within six hours",
     "w": [
      "A report within a year",
      "No report",
      "Payment of a fee"
     ],
     "why": "The clock starts when the incident is noticed."
    },
    {
     "q": "Which question fits a blameless review?",
     "a": "What made this mistake easy to make?",
     "w": [
      "Who should be dismissed?",
      "Who was on duty when it happened?",
      "Why are users careless?"
     ],
     "why": "It looks for changes to the system."
    },
    {
     "q": "Why keep a timeline from the start?",
     "a": "Memory fails under stress and facts are needed later",
     "w": [
      "It proves to the intruder that you are watching them",
      "It is good exercise",
      "It encrypts evidence"
     ],
     "why": "Investigators, lawyers and the review all rely on it."
    },
    {
     "q": "Restoring backups before closing the way in leads to",
     "a": "a second break-in",
     "w": [
      "a faster finish",
      "better evidence",
      "lower cost"
     ],
     "why": "The intruder simply returns."
    }
   ],
   "practice": [
    {
     "q": "An intruder has read access to a shared mailbox. Order these: reset the password, end active sessions, check forwarding rules, tell the team.",
     "a": "End sessions and reset the password together, then check forwarding rules, since these survive a reset, then tell the team by another channel."
    },
    {
     "q": "Write two sentences to tell customers that their email addresses, but not passwords, were exposed.",
     "a": "On 3 July someone copied a list of our customers' email addresses, and passwords and payment details were not included. Expect more fake emails that use our name, and do not click links that ask you to log in."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "eye",
      0.4,
      0,
      "Monitoring",
      "Raises the alert at 02:14."
     ],
     [
      "l",
      "person",
      4,
      1.5,
      "Incident lead",
      "Decides. Keeps the timeline."
     ],
     [
      "m",
      "laptop",
      7.6,
      0,
      "Infected PC",
      "Isolate it, but leave it running."
     ],
     [
      "b",
      "data",
      10,
      2,
      "Clean backup",
      "Tested last month."
     ],
     [
      "t",
      "scroll",
      4,
      3.9,
      "Timeline",
      "Who did what, and when."
     ],
     [
      "r",
      "crowd",
      7.6,
      3.9,
      "Review",
      "Everyone learns, nobody is blamed."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "l",
        "k": "open",
        "l": "02:14 alert"
       },
       {
        "f": "l",
        "t": "t",
        "k": "open",
        "l": "first entry"
       }
      ],
      "Confirm",
      "Is it real, how wide and how bad? Start writing things down."
     ],
     [
      [
       {
        "f": "l",
        "t": "m",
        "k": "bad",
        "l": "disconnect"
       },
       {
        "f": "m"
       }
      ],
      "Contain",
      "Off the network but still powered. End sessions and disable the account."
     ],
     [
      [
       {
        "f": "b",
        "t": "m",
        "k": "open",
        "l": "restore"
       },
       {
        "f": "m"
       }
      ],
      "Remove and recover",
      "Close the way in first. Then restore and watch closely for a return."
     ],
     [
      [
       {
        "f": "t",
        "t": "r",
        "k": "open",
        "l": "what happened"
       },
       {
        "f": "r",
        "t": "l",
        "k": "open",
        "l": "three changes"
       }
      ],
      "Learn",
      "The timeline becomes a review. Three changes make the next night quieter."
     ]
    ]
   },
   "intro": "At 02:14 an alert says that an administrator account has logged in from a country where nobody works. What you do in the next hour depends mostly on what you did last month: who is on call, where the phone numbers are, whether the backups were tested. // Incidents happen to careful organisations too. The good ones are not those that never fall. They get up quickly.",
   "obj": [
    "List the phases of response",
    "Choose containment steps without destroying evidence",
    "Hold a blameless review"
   ],
   "code": {
    "h": "The first page of a plan",
    "t": "Lead tonight:      name, phone          Deputy: name, phone\nDecide severity:   1 critical  2 serious  3 minor\nFirst 15 minutes:  confirm, start timeline, call lead\nFirst hour:        isolate machines, disable accounts, save logs\nDo not:            wipe, reboot, negotiate or post online\nTell:              management, legal, CERT-In (within 6 hours if required)\nBackup chat:       a group outside the company network"
   },
   "demo": {
    "h": "Write a one-page plan",
    "s": [
     "Choose your home, club or company",
     "Write three names with phone numbers, and print them",
     "List your five most important systems and where the backups are",
     "Describe what you would do if the main email account were taken over",
     "Practise it aloud with one other person and fix what did not work"
    ]
   },
   "apps": [
    "Banks run full rehearsals with regulators",
    "Hospitals switch to paper charts during outages",
    "Families can plan for a stolen phone in the same way"
   ],
   "summary": "Good response is prepared in advance and practised. Confirm, contain, remove, recover and learn, while keeping evidence, meeting legal duties and speaking plainly.",
   "take": [
    "Prepare before you need it",
    "Isolate, keep evidence, then repair",
    "Blame hides the next problem"
   ],
   "reading": [
    "NIST SP 800-61, Computer Security Incident Handling Guide",
    "CERT-In Directions of 28 April 2022",
    "Site Reliability Engineering by Google, chapter on postmortem culture"
   ],
   "words": 872,
   "mins": 11
  }
 ],
 "title": "Cybersecurity & Critical Infrastructure",
 "level": "Intermediate",
 "desc": "Defending networks, clouds and power systems: principles, threats, lawful testing and recovery.",
 "objectives": [
  "Apply the CIA triad and risk thinking",
  "Describe common threats without fear or myth",
  "Plan a calm response to an incident"
 ],
 "prereq": [
  "Course 4 for networking basics",
  "Curiosity about how organisations work"
 ],
 "outcomes": [
  "Prioritise fixes by risk",
  "Explain segmentation of an industrial network",
  "Write a one-page incident plan"
 ]
});
