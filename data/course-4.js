K.courses.push({
 "id": 4,
 "chapters": [
  {
   "n": 31,
   "title": "How the Internet Works",
   "desc": "Clients, servers, packets and the networks that pass them along.",
   "keys": "packet, IP, TCP, router, port, client, server",
   "lab": null,
   "related": [
    32,
    33,
    62
   ],
   "sections": [
    {
     "h": "Addresses and packets",
     "t": "Every device on the internet has an **IP address**, such as 203.0.113.9 or a longer IPv6 one. Data travels in **packets** of about 1,500 bytes, each marked with source and destination like a postcard. **Routers** read the destination and forward the packet one hop nearer. No router knows the whole route."
    },
    {
     "h": "Reliability and ports",
     "t": "IP makes no promise of delivery. **TCP** adds it: it numbers the bytes, confirms arrival and resends losses. It opens with three messages: SYN, SYN-ACK, ACK. **UDP** skips all that for speed, which suits calls and games. A **port** number says which program should receive the data: 443 for HTTPS, 53 for DNS."
    },
    {
     "h": "Who can look?",
     "t": "Your Wi-Fi owner, internet provider, transit networks and the server's host all handle your packets. Without encryption each could read or change them. With encryption they still see the addresses, sizes and times. The early designers connected friendly laboratories and left security to be added later."
    }
   ],
   "history": [
    {
     "y": "1969",
     "t": "The first ARPANET message is sent between UCLA and Stanford Research Institute."
    },
    {
     "y": "1974",
     "t": "Vint Cerf and Bob Kahn publish the design that becomes TCP/IP."
    },
    {
     "y": "1983",
     "t": "ARPANET switches to TCP/IP on 1 January."
    },
    {
     "y": "1991",
     "t": "The World Wide Web becomes available to the public."
    }
   ],
   "terms": [
    {
     "t": "Packet",
     "d": "A small unit of data with its own source and destination address."
    },
    {
     "t": "IP address",
     "d": "The number that identifies a device on a network."
    },
    {
     "t": "Router",
     "d": "A device that forwards packets towards their destination."
    },
    {
     "t": "Port",
     "d": "A number that directs data to the right program on a device."
    }
   ],
   "check": [
    {
     "q": "Can two packets from one page take different routes?",
     "a": "Yes. TCP puts the data back in order when it arrives."
    },
    {
     "q": "What does encryption not hide from your provider?",
     "a": "The addresses you contact, how much data flows, and when."
    }
   ],
   "quiz": [
    {
     "q": "What does TCP add to IP?",
     "a": "Reliable, ordered delivery",
     "w": [
      "Encryption of every packet",
      "Faster hardware",
      "Domain names"
     ],
     "why": "It numbers, confirms and resends."
    },
    {
     "q": "Which port is standard for HTTPS?",
     "a": "443",
     "w": [
      "80",
      "53",
      "25"
     ],
     "why": "Port 80 is unencrypted HTTP."
    },
    {
     "q": "What does a router read in order to forward a packet?",
     "a": "The destination address",
     "w": [
      "The full message",
      "The password",
      "The file name"
     ],
     "why": "It needs only the address to choose the next hop."
    },
    {
     "q": "Why are video calls often sent over UDP?",
     "a": "Late data is useless, so resending wastes time",
     "w": [
      "It is encrypted by design",
      "It guarantees delivery",
      "It hides the caller's address from the network"
     ],
     "why": "A dropped fragment is better than a delay."
    },
    {
     "q": "Who can see the size and timing of your encrypted traffic?",
     "a": "Any network that carries it",
     "w": [
      "Nobody",
      "Only the server",
      "Only the browser maker"
     ],
     "why": "Encryption hides the content, not the existence of traffic."
    }
   ],
   "practice": [
    {
     "q": "A file of 3 MB is sent in packets carrying 1,460 bytes each. About how many are needed?",
     "a": "3,000,000 ÷ 1,460 is about 2,055 packets."
    },
    {
     "q": "List three parties that handle your packets in a cafe.",
     "a": "The cafe's Wi-Fi, its internet provider, and at least one larger network before the server's host."
    }
   ],
   "scene": {
    "n": [
     [
      "p",
      "laptop",
      0.4,
      0,
      "Your laptop",
      "Splits the request into packets."
     ],
     [
      "w",
      "pylon",
      3,
      1.8,
      "Cafe Wi-Fi",
      "The first stranger to handle them."
     ],
     [
      "i",
      "net",
      5.4,
      0,
      "Provider",
      "Forwards to larger networks."
     ],
     [
      "t",
      "globe",
      7.6,
      1.8,
      "Transit network",
      "Carries traffic between countries."
     ],
     [
      "s",
      "server",
      10,
      0,
      "Web server",
      "Puts the packets back in order."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "p",
        "t": "w",
        "k": "open",
        "l": "packet 1"
       }
      ],
      "Leave home",
      "The packet carries your address and the server's, like a postcard."
     ],
     [
      [
       {
        "f": "w",
        "t": "i",
        "k": "open",
        "l": "packet 1"
       },
       {
        "f": "i",
        "t": "t",
        "k": "open",
        "l": "packet 1"
       }
      ],
      "Hop by hop",
      "Each router reads the destination and passes it on."
     ],
     [
      [
       {
        "f": "t",
        "t": "s",
        "k": "open",
        "l": "packet 1"
       },
       {
        "f": "s"
       }
      ],
      "Arrive and confirm",
      "The server collects packets, sorts them by number and asks again for any that are missing."
     ],
     [
      [
       {
        "f": "w",
        "t": "p",
        "k": "bad",
        "l": "reading"
       },
       {
        "f": "i"
       }
      ],
      "Everyone could look",
      "Each stop could copy an unencrypted packet. The network was built to deliver, not to keep secrets."
     ]
    ]
   },
   "intro": "When you open a page, your request is chopped into small packets. Each one is passed between a dozen or so machines owned by companies you have never heard of, and most arrive within a tenth of a second. // None of those machines was chosen for being trustworthy. Knowing that is the starting point for every protection in this course.",
   "obj": [
    "Describe packets, addresses and ports",
    "Explain what TCP adds to IP",
    "Point to where traffic can be watched"
   ],
   "code": {
    "h": "Watch the route yourself",
    "t": "Windows:       tracert example.com\nmacOS/Linux:   traceroute example.com\n\n 1   192.168.1.1        your own router        2 ms\n 2   10.20.0.1          your provider          9 ms\n 3   203.0.113.45       a larger network      14 ms\n ...\n11   198.51.100.7       the server           132 ms    (sample output)"
   },
   "demo": {
    "h": "Trace a page",
    "s": [
     "Open a command prompt or terminal",
     "Run the trace command for a site you know",
     "Count the hops and look for a jump in the time, which often marks a sea crossing",
     "Run it for a site in your own country and compare",
     "Note that stars mean a router chose not to reply"
    ]
   },
   "apps": [
    "Streaming services place servers near viewers to cut the hops",
    "Support teams use traceroute to find where a connection fails",
    "Undersea cables carry most traffic between continents"
   ],
   "summary": "The internet passes addressed packets through many independent networks. TCP makes delivery reliable, but nothing in the basic design keeps the content private.",
   "take": [
    "Packets are like postcards",
    "TCP gives order and IP gives direction",
    "Assume the network is watching"
   ],
   "reading": [
    "Computer Networking: A Top-Down Approach by Kurose and Ross",
    "Where Wizards Stay Up Late by Hafner and Lyon",
    "RFC 9293, Transmission Control Protocol"
   ],
   "words": 761,
   "mins": 10
  },
  {
   "n": 32,
   "title": "Domain Name System",
   "desc": "Turning names into addresses, and the attacks that turn them into wrong ones.",
   "keys": "DNS, resolver, cache poisoning, DNSSEC, DoH, nameserver",
   "lab": null,
   "related": [
    31,
    34,
    39
   ],
   "sections": [
    {
     "h": "A tree of directories",
     "t": "Your device asks a **resolver**, often run by your provider. If the resolver has no recent answer it asks a *root* server, which points to the servers for `.com`, which point to the **authoritative** server for example.com, which knows the address. Each answer carries a lifetime, the TTL, and is remembered until it ends."
    },
    {
     "h": "Forged answers",
     "t": "Classic DNS uses short unprotected messages. If an attacker can get a false reply accepted first, the resolver stores it and serves it to everyone. This is **cache poisoning**. In 2008 Dan Kaminsky showed how to do it in seconds, which forced an emergency update across the industry. Attackers also steal logins at domain registrars and change the records at the source."
    },
    {
     "h": "Two different fixes",
     "t": "**DNSSEC** adds signatures, so a resolver can tell that an answer came from the owner and was not altered. It does not hide the question. **DNS over HTTPS** and **DNS over TLS** encrypt the question between you and your resolver, so the cafe cannot read it. They do not prove that the answer is honest. The two solve different halves."
    }
   ],
   "history": [
    {
     "y": "1983",
     "t": "Paul Mockapetris designs DNS to replace a single shared hosts file."
    },
    {
     "y": "2008",
     "t": "Dan Kaminsky reveals a serious cache poisoning flaw."
    },
    {
     "y": "2010",
     "t": "The DNS root zone is signed with DNSSEC."
    },
    {
     "y": "2018",
     "t": "DNS over HTTPS is standardised as RFC 8484."
    }
   ],
   "terms": [
    {
     "t": "Resolver",
     "d": "The server that looks up names on your behalf and remembers answers."
    },
    {
     "t": "Authoritative server",
     "d": "The server that holds the official records for a domain."
    },
    {
     "t": "Cache poisoning",
     "d": "Tricking a resolver into storing a false answer."
    },
    {
     "t": "DNSSEC",
     "d": "Signatures on DNS records that prove their origin."
    }
   ],
   "check": [
    {
     "q": "If DNS sends you to a fake server, does HTTPS help?",
     "a": "Yes. The fake server lacks a valid certificate for the name, so the browser warns you."
    },
    {
     "q": "Does DNSSEC hide which sites you look up?",
     "a": "No. It proves answers are genuine and leaves the question readable."
    }
   ],
   "quiz": [
    {
     "q": "What does an A record hold?",
     "a": "An IPv4 address",
     "w": [
      "A mail server",
      "A certificate",
      "A password"
     ],
     "why": "It maps a name to an IPv4 address."
    },
    {
     "q": "In what order does a resolver ask, with an empty cache?",
     "a": "Root, top-level domain, authoritative",
     "w": [
      "Authoritative, root, top-level domain",
      "Browser, printer, root",
      "Mail server, root, client"
     ],
     "why": "Each level points to the next."
    },
    {
     "q": "What does DNS over HTTPS protect?",
     "a": "The privacy of your query on the way to the resolver",
     "w": [
      "The correctness of the zone data",
      "The records held at the domain owner's own server",
      "The registrar account"
     ],
     "why": "It encrypts the path but does not sign the records."
    },
    {
     "q": "What limits how long a poisoned answer lasts?",
     "a": "Its TTL",
     "w": [
      "The key length",
      "The port number",
      "The size of the page"
     ],
     "why": "Cached records expire when their time to live ends."
    },
    {
     "q": "Why was the 2008 flaw so serious?",
     "a": "One forged answer could mislead every user of a resolver",
     "w": [
      "It let attackers read encrypted pages without a certificate",
      "It deleted websites",
      "It revealed bank passwords directly"
     ],
     "why": "Resolvers share cached answers among many people."
    }
   ],
   "practice": [
    {
     "q": "A site owner moves to a new server, but some visitors still reach the old one for a day. Why?",
     "a": "Their resolvers hold the old address until its TTL runs out."
    },
    {
     "q": "Which fix would stop a cafe from logging the names you look up?",
     "a": "DNS over HTTPS or DNS over TLS."
    }
   ],
   "scene": {
    "n": [
     [
      "y",
      "laptop",
      0.4,
      1.6,
      "You",
      "Want the address of example.com."
     ],
     [
      "r",
      "book",
      4,
      1.6,
      "Resolver",
      "Asks around and remembers."
     ],
     [
      "o",
      "globe",
      8,
      0,
      "Root and .com",
      "Point the way."
     ],
     [
      "a",
      "data",
      10,
      1.7,
      "Authority",
      "Holds the official record."
     ],
     [
      "x",
      "spy",
      7,
      3.6,
      "Forger",
      "Races to answer first."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "y",
        "t": "r",
        "k": "open",
        "l": "example.com?"
       }
      ],
      "Ask",
      "Your device asks one question: what is the address of this name?"
     ],
     [
      [
       {
        "f": "r",
        "t": "o",
        "k": "open",
        "l": "where?"
       },
       {
        "f": "o",
        "t": "r",
        "k": "open",
        "l": "ask that one"
       }
      ],
      "Follow the signs",
      "The root points to .com, which points to the domain's own server."
     ],
     [
      [
       {
        "f": "r",
        "t": "a",
        "k": "open",
        "l": "address?"
       },
       {
        "f": "a",
        "t": "r",
        "k": "open",
        "l": "203.0.113.9"
       }
      ],
      "The official answer",
      "The resolver stores it and passes it to you."
     ],
     [
      [
       {
        "f": "x",
        "t": "r",
        "k": "bad",
        "l": "66.66.6.6"
       }
      ],
      "Poison",
      "If a forged reply is accepted first, everyone using this resolver is misled. A DNSSEC signature would expose it."
     ]
    ]
   },
   "intro": "People remember names. Machines route by numbers. Between them sits the **Domain Name System**, a worldwide directory that answers *what is the address of example.com?* billions of times a day. // If someone can change the answer, they can send you to a different machine while the address bar looks right. So this quiet directory is a favourite target.",
   "obj": [
    "Trace a DNS lookup",
    "Explain cache poisoning",
    "Compare DNSSEC with encrypted DNS"
   ],
   "code": {
    "h": "Ask the directory a question",
    "t": "nslookup example.com\n\nrecord types you will meet\nA      name -> IPv4 address\nAAAA   name -> IPv6 address\nMX     where to deliver mail\nCNAME  this name is an alias of another\nTXT    free text, used for mail security and ownership checks"
   },
   "demo": {
    "h": "Look behind a name",
    "s": [
     "Open a terminal and run nslookup for a site you use",
     "Note the address and which resolver answered",
     "Run it with MX records: nslookup -type=mx example.com",
     "Try a name that does not exist and read the error",
     "Change your resolver in the network settings only if you own the device, and compare the speed"
    ]
   },
   "apps": [
    "Content networks use DNS to send you to a nearby server",
    "Email systems check TXT records to spot forged senders",
    "Family filters block sites by refusing to answer for them"
   ],
   "summary": "DNS is a chain of directories that maps names to addresses. Signatures protect the truth of the answers and encryption protects the privacy of the questions.",
   "take": [
    "Names are resolved step by step and cached",
    "A false answer misleads everyone who shares it",
    "Truth and privacy need separate tools"
   ],
   "reading": [
    "RFC 1034, Domain Names: Concepts and Facilities",
    "RFC 8484, DNS Queries over HTTPS",
    "Cricket Liu and Paul Albitz, DNS and BIND"
   ],
   "words": 814,
   "mins": 10
  },
  {
   "n": 33,
   "title": "HTTP Protocol",
   "desc": "Requests, responses, headers and cookies: the plain language of the web.",
   "keys": "HTTP, GET, POST, status code, header, cookie, session",
   "lab": null,
   "related": [
    31,
    34,
    38
   ],
   "sections": [
    {
     "h": "Request and response",
     "t": "A **request** has a method, a path and headers. `GET` fetches and `POST` sends data. The **response** starts with a status code: 200 is success, 301 a permanent move, 403 forbidden, 404 not found, 500 a server error. Headers carry details such as the type of content. The body carries the page itself."
    },
    {
     "h": "Memory through cookies",
     "t": "HTTP forgets you after each reply. To keep you logged in, the server sends a **cookie** holding a random session identifier, and the browser returns it with every later request. Whoever has that cookie *is* you as far as the server knows. So session cookies need guarding as carefully as passwords."
    },
    {
     "h": "What goes wrong in plain HTTP",
     "t": "In 2010 an add-on called Firesheep collected session cookies from people sharing open Wi-Fi and let the user click to enter their accounts. Nothing was cracked. The cookies were simply visible. Networks have also inserted adverts into plain pages. Three things are missing: secrecy, integrity and any proof of which server is speaking."
    }
   ],
   "history": [
    {
     "y": "1991",
     "t": "Tim Berners-Lee documents the first version, now called HTTP 0.9."
    },
    {
     "y": "1994",
     "t": "Lou Montulli creates cookies at Netscape."
    },
    {
     "y": "1997",
     "t": "HTTP/1.1 is standardised, with a major revision in 1999."
    },
    {
     "y": "2022",
     "t": "HTTP/3 is standardised over QUIC, which is always encrypted."
    }
   ],
   "terms": [
    {
     "t": "HTTP",
     "d": "The protocol by which browsers and servers exchange requests and responses."
    },
    {
     "t": "Status code",
     "d": "A three-digit number that reports the result of a request."
    },
    {
     "t": "Cookie",
     "d": "A small value stored by the browser and returned to the site that set it."
    },
    {
     "t": "Session hijacking",
     "d": "Taking over an account by stealing its session cookie."
    }
   ],
   "check": [
    {
     "q": "Why should passwords never be sent in the address of a GET request?",
     "a": "Addresses are saved in history, logs and referrer headers, where others may read them."
    },
    {
     "q": "What does the HttpOnly mark on a cookie do?",
     "a": "It stops scripts in the page from reading it, which limits theft by injected code."
    }
   ],
   "quiz": [
    {
     "q": "What does status 404 mean?",
     "a": "Not found",
     "w": [
      "Success",
      "Server error",
      "Moved permanently"
     ],
     "why": "The server has no page at that path."
    },
    {
     "q": "Why do sites use cookies for login?",
     "a": "HTTP itself remembers nothing between requests",
     "w": [
      "Cookies are encrypted",
      "They make pages faster",
      "Pages are too large to be sent in one single reply"
     ],
     "why": "The session identifier links your requests together."
    },
    {
     "q": "What did Firesheep collect?",
     "a": "Session cookies sent over open Wi-Fi",
     "w": [
      "Encrypted passwords",
      "Certificates",
      "Certificates copied from secure websites"
     ],
     "why": "The cookies travelled unencrypted."
    },
    {
     "q": "Which cookie attribute limits it to HTTPS?",
     "a": "Secure",
     "w": [
      "HttpOnly",
      "SameSite",
      "Path"
     ],
     "why": "The browser will not send a Secure cookie over plain HTTP."
    },
    {
     "q": "Which method is suited to submitting a form that changes data?",
     "a": "POST",
     "w": [
      "GET",
      "HEAD",
      "TRACE"
     ],
     "why": "GET is meant for fetching without side effects."
    }
   ],
   "practice": [
    {
     "q": "What does a 301 response with the header Location: https://site.example tell the browser?",
     "a": "The page has moved for good, so go to the secure address and remember it."
    },
    {
     "q": "A cookie is set with no attributes on a login site. Name two risks.",
     "a": "It can be sent over plain HTTP and read on the network, and scripts in the page can read it."
    }
   ],
   "scene": {
    "n": [
     [
      "b",
      "laptop",
      0.4,
      0,
      "Browser",
      "Asks for pages."
     ],
     [
      "s",
      "server",
      9.6,
      0,
      "Server",
      "Forgets you after every reply."
     ],
     [
      "c",
      "coin",
      5,
      0,
      "Cookie",
      "A random number that stands for your login."
     ],
     [
      "f",
      "spy",
      5,
      2.6,
      "Same Wi-Fi",
      "Sees every plain request."
     ],
     [
      "a",
      "phone",
      9.6,
      2.8,
      "His browser",
      "Now carries your cookie."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "b",
        "t": "s",
        "k": "open",
        "l": "GET /timetable"
       }
      ],
      "Ask",
      "A few lines of readable text."
     ],
     [
      [
       {
        "f": "s",
        "t": "b",
        "k": "open",
        "l": "200 + cookie"
       }
      ],
      "Answer",
      "The page comes back with a session number. The browser keeps it."
     ],
     [
      [
       {
        "f": "b",
        "t": "s",
        "k": "open",
        "l": "cookie 9f2c"
       }
      ],
      "Remembered",
      "Each later request shows the number, so you stay logged in."
     ],
     [
      [
       {
        "f": "b",
        "t": "f",
        "k": "bad",
        "l": "cookie 9f2c"
       },
       {
        "f": "f",
        "t": "a",
        "k": "bad",
        "l": "9f2c"
       },
       {
        "f": "a",
        "t": "s",
        "k": "open",
        "l": "cookie 9f2c"
       }
      ],
      "Borrowed identity",
      "On plain HTTP he copies the number. The server cannot tell the two browsers apart."
     ]
    ]
   },
   "intro": "Beneath every web page is a short written conversation. The browser says *GET /timetable please* and the server says *200 OK, here it is*. It is close enough to English that you can read it. // So can anyone on the path, because plain HTTP has no secrets. Before securing it, look at what it says.",
   "obj": [
    "Read a request and a response",
    "Interpret common status codes",
    "Explain how cookies keep you logged in"
   ],
   "code": {
    "h": "A whole conversation",
    "t": "GET /timetable HTTP/1.1\nHost: school.example\nCookie: session=9f2c41d7\n\nHTTP/1.1 200 OK\nContent-Type: text/html\nSet-Cookie: session=9f2c41d7; Secure; HttpOnly; SameSite=Lax\n\n<h1>Monday: Maths, History...</h1>"
   },
   "demo": {
    "h": "Read real headers",
    "s": [
     "Open any site and press F12 to open the developer tools",
     "Choose the Network tab and reload",
     "Select the first line and find the status code",
     "Look for Set-Cookie and note whether Secure and HttpOnly appear",
     "Ask for a page that does not exist and find the 404"
    ]
   },
   "apps": [
    "Phone apps talk to their servers with the same requests",
    "Search engines read status codes to drop dead pages",
    "Online payment pages send data with POST, never in the address"
   ],
   "summary": "HTTP is a readable exchange of requests and responses, with cookies supplying memory. It has no secrecy, integrity or identity of its own, which is the gap HTTPS fills.",
   "take": [
    "Status codes tell the story of a request",
    "A session cookie is as good as a password",
    "Plain HTTP can be read and changed on the way"
   ],
   "reading": [
    "RFC 9110, HTTP Semantics",
    "MDN Web Docs, An overview of HTTP",
    "The Tangled Web by Michal Zalewski"
   ],
   "words": 745,
   "mins": 10
  },
  {
   "n": 34,
   "title": "HTTPS Explained",
   "desc": "What the padlock really promises, and what it does not.",
   "keys": "HTTPS, padlock, TLS, HSTS, encryption in transit, phishing",
   "lab": "https",
   "related": [
    33,
    35,
    36
   ],
   "sections": [
    {
     "h": "Three guarantees",
     "t": "**Encryption** hides the page, the path, your cookies and what you type. **Integrity** means that altered data is rejected. **Authentication** means the server proved that it controls the domain in the address bar. All three come from TLS, which the next chapter opens up."
    },
    {
     "h": "What it does not promise",
     "t": "HTTPS says the connection to *this domain* is secure. It says nothing about who runs it. A fraudster can register `my-bank-login.example` and get a valid certificate in minutes, so most phishing sites use HTTPS too. Nor does it protect data once it arrives: a careless shop can still lose your card details. Your provider can usually still see the site name."
    },
    {
     "h": "Closing the first step",
     "t": "If you type a bare name, a browser may try plain HTTP first, and an attacker can intercept that first request and keep you on HTTP. This is **SSL stripping**. With **HSTS** a site tells the browser to use only HTTPS from now on. Browsers also ship a preload list of such sites, so even the first visit is safe."
    }
   ],
   "history": [
    {
     "y": "1994",
     "t": "Netscape creates HTTPS for its browser."
    },
    {
     "y": "2009",
     "t": "Moxie Marlinspike demonstrates SSL stripping."
    },
    {
     "y": "2015",
     "t": "Let's Encrypt begins issuing free automated certificates."
    },
    {
     "y": "2018",
     "t": "Chrome starts marking all plain HTTP pages as Not secure."
    }
   ],
   "terms": [
    {
     "t": "HTTPS",
     "d": "HTTP carried inside a TLS-protected connection."
    },
    {
     "t": "HSTS",
     "d": "A rule that tells browsers to use only HTTPS for a site."
    },
    {
     "t": "SSL stripping",
     "d": "Keeping a victim on plain HTTP by intercepting the first request."
    },
    {
     "t": "Phishing",
     "d": "Tricking people into giving secrets to a fake site or person."
    }
   ],
   "check": [
    {
     "q": "Can a fake shop have a padlock?",
     "a": "Yes. The padlock shows a secure connection to the domain shown, not that the owner is honest."
    },
    {
     "q": "Does your employer see your HTTPS pages?",
     "a": "On your own device, only addresses and names. On a managed work device the employer may install its own certificate and inspect the content."
    }
   ],
   "quiz": [
    {
     "q": "Which of these does HTTPS hide from the Wi-Fi owner?",
     "a": "The exact page you read",
     "w": [
      "The server's IP address",
      "The amount of data",
      "The time of the visit"
     ],
     "why": "The path and content are inside the encrypted tube."
    },
    {
     "q": "A valid certificate shows that the server",
     "a": "controls that domain name",
     "w": [
      "is run by an honest company",
      "stores data safely",
      "has no viruses"
     ],
     "why": "Standard certificates check only control of the domain."
    },
    {
     "q": "What does HSTS prevent?",
     "a": "Falling back to plain HTTP",
     "w": [
      "Weak passwords",
      "Someone registering a similar domain",
      "Phishing emails"
     ],
     "why": "The browser refuses to use HTTP for that site."
    },
    {
     "q": "You see a padlock on paypa1.example. What should you conclude?",
     "a": "The connection is encrypted, but to the wrong site",
     "w": [
      "The site is genuine because browsers check spelling",
      "The certificate must be stolen",
      "The site cannot take payments"
     ],
     "why": "Read the name: the letter l has been replaced by 1."
    },
    {
     "q": "Why does integrity matter on a public news site?",
     "a": "Someone on the path could insert false text or malware",
     "w": [
      "Readers would otherwise be unable to see who wrote each article",
      "It speeds up loading",
      "It hides the site name"
     ],
     "why": "Even public content must arrive unaltered."
    }
   ],
   "practice": [
    {
     "q": "Your friend says, *I checked the padlock, so the shop is safe.* What do you reply?",
     "a": "The padlock protects the connection. To judge the shop, check the exact name, independent reviews and contact details."
    },
    {
     "q": "Which two rows in the table stay visible to an onlooker and could still reveal something private?",
     "a": "The site name and the traffic timing. Visiting a health clinic's site at midnight tells a story without any content."
    }
   ],
   "scene": {
    "n": [
     [
      "y",
      "laptop",
      0.4,
      0.4,
      "Your browser",
      "Seals each request before it leaves."
     ],
     [
      "w",
      "spy",
      5,
      2.8,
      "Cafe Wi-Fi",
      "Carries your traffic and would like to read it."
     ],
     [
      "s",
      "server",
      9.6,
      0.4,
      "The site",
      "Proved that it controls the domain."
     ],
     [
      "c",
      "signed",
      5,
      0,
      "Certificate",
      "Ties the domain to a public key."
     ],
     [
      "f",
      "server",
      9.6,
      3,
      "Fake site",
      "Has a padlock too, for a different name."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "y",
        "k": "open",
        "l": "certificate"
       },
       {
        "f": "c"
       }
      ],
      "Show papers",
      "Before anything private is sent, the server proves it controls the name you asked for."
     ],
     [
      [
       {
        "f": "y",
        "t": "s",
        "k": "lock",
        "l": "x9$kQ"
       },
       {
        "f": "s",
        "t": "y",
        "k": "lock",
        "l": "7f!Lm"
       }
      ],
      "Talk through a tube",
      "Page, cookies and password are sealed in both directions."
     ],
     [
      [
       {
        "f": "y",
        "t": "w",
        "k": "lock",
        "l": "x9$kQ"
       },
       {
        "f": "w"
       }
      ],
      "What the cafe sees",
      "An address, a size and a time. Change one byte and the browser rejects it."
     ],
     [
      [
       {
        "f": "f",
        "t": "y",
        "k": "open",
        "l": "padlock"
       }
      ],
      "Read the name",
      "A fraudster can also get a certificate, for the fraudster's own domain. The padlock is real and the name is wrong."
     ]
    ]
   },
   "intro": "HTTPS is ordinary HTTP spoken inside a sealed tube. The words are the same. What changes is that the network between you and the site can no longer read them, alter them or pretend to be the other end. // Over 90% of pages opened in major browsers now travel this way. It is a success story, but one that people often misread.",
   "obj": [
    "State the three guarantees of HTTPS",
    "List what stays visible",
    "Explain HSTS"
   ],
   "code": {
    "h": "What an onlooker sees",
    "t": "                     HTTP            HTTPS\nsite address (IP)    visible         visible\nsite name            visible         usually visible\npage path            visible         hidden\ncookies, passwords   visible         hidden\npage content         visible         hidden\namount and timing    visible         visible"
   },
   "demo": {
    "h": "Inspect a padlock",
    "s": [
     "Open a site you use for banking or email",
     "Select the icon to the left of the address",
     "Open the connection details and then the certificate",
     "Read which name it was issued to and who issued it",
     "Compare the name letter by letter with the address you meant to visit"
    ]
   },
   "apps": [
    "Browsers block cameras and location on pages without HTTPS",
    "Payment card rules demand encryption for card data",
    "Free certificates let small blogs and schools use HTTPS"
   ],
   "summary": "HTTPS gives encryption, integrity and proof of the domain for the journey between browser and server. It does not judge the owner's honesty, so reading the address still matters.",
   "take": [
    "The padlock is about the connection",
    "Read the domain name every time",
    "Some information about your visit remains visible"
   ],
   "reading": [
    "Bulletproof TLS and PKI by Ivan Ristić",
    "Let's Encrypt, How It Works",
    "Google Transparency Report, HTTPS encryption on the web"
   ],
   "words": 853,
   "mins": 11
  },
  {
   "n": 35,
   "title": "SSL and TLS",
   "desc": "The handshake that builds a secure channel, and how TLS 1.3 made it simpler.",
   "keys": "TLS 1.3, handshake, cipher suite, SSL, record, session key, HKDF",
   "lab": "https",
   "related": [
    30,
    34,
    36
   ],
   "sections": [
    {
     "h": "The handshake",
     "t": "The client says hello with its supported ciphers and a fresh key share. The server answers with its own key share. Both compute the same secret by Diffie-Hellman, and from here on everything is encrypted. The server sends its **certificate**, a signature over the conversation so far, and a *Finished* code. The client checks them, sends its own Finished, and data flows."
    },
    {
     "h": "What each part is for",
     "t": "The key shares give secrecy with forward secrecy. The signature proves that the server holds the private key matching the certificate. The Finished codes cover every earlier message, so an attacker who altered the hello, perhaps to force a weak cipher, is caught. After that the **record layer** seals each chunk with AES-GCM or ChaCha20-Poly1305."
    },
    {
     "h": "Learning by removal",
     "t": "Attacks named BEAST, CRIME, Lucky 13, POODLE and FREAK hit older versions through weak ciphers, compression or export-grade keys. TLS 1.3 answered by deleting options. RSA key transport, CBC ciphers, RC4, SHA-1 signatures and compression are gone. Only a handful of cipher suites remain. Fewer choices mean fewer ways to choose badly."
    }
   ],
   "history": [
    {
     "y": "1995",
     "t": "SSL 2.0 ships in Netscape and proves badly flawed. SSL 3.0 follows in 1996."
    },
    {
     "y": "1999",
     "t": "TLS 1.0 replaces SSL."
    },
    {
     "y": "2014",
     "t": "The Heartbleed bug in OpenSSL leaks server memory."
    },
    {
     "y": "2018",
     "t": "TLS 1.3 is published as RFC 8446."
    },
    {
     "y": "2021",
     "t": "TLS 1.0 and 1.1 are formally retired."
    }
   ],
   "terms": [
    {
     "t": "TLS",
     "d": "Transport Layer Security, the protocol that protects data between two programs on a network."
    },
    {
     "t": "Handshake",
     "d": "The opening messages that agree keys and prove identity."
    },
    {
     "t": "Cipher suite",
     "d": "A named set of algorithms used together in a connection."
    },
    {
     "t": "Record layer",
     "d": "The part of TLS that seals application data in chunks."
    }
   ],
   "check": [
    {
     "q": "Why sign the whole conversation and not just the certificate?",
     "a": "It binds the proof to this session, so an old signature cannot be replayed and changes are detected."
    },
    {
     "q": "What was Heartbleed: a flaw in TLS or in software?",
     "a": "In software. A missing length check in OpenSSL returned memory that should have stayed private."
    }
   ],
   "quiz": [
    {
     "q": "How many round trips does a full TLS 1.3 handshake need before the client can send data?",
     "a": "One",
     "w": [
      "Two",
      "Three",
      "None"
     ],
     "why": "TLS 1.2 needed two."
    },
    {
     "q": "What proves that the server owns its certificate?",
     "a": "A signature made with the matching private key",
     "w": [
      "The padlock picture",
      "A matching entry in the domain's DNS records",
      "The length of the key"
     ],
     "why": "The certificate alone is public and can be copied."
    },
    {
     "q": "Which was removed in TLS 1.3?",
     "a": "RSA key transport",
     "w": [
      "AES-GCM",
      "Certificates",
      "Diffie-Hellman"
     ],
     "why": "It lacked forward secrecy."
    },
    {
     "q": "What do the Finished messages detect?",
     "a": "Any tampering with the handshake",
     "w": [
      "A certificate that has expired",
      "Expired certificates",
      "Weak passwords"
     ],
     "why": "They authenticate every earlier message."
    },
    {
     "q": "Which should a server still offer?",
     "a": "TLS 1.3 and TLS 1.2",
     "w": [
      "SSL 3.0",
      "TLS 1.0",
      "SSL 2.0"
     ],
     "why": "The older versions are broken or retired."
    }
   ],
   "practice": [
    {
     "q": "Put in order: certificate, client hello, encrypted page, server hello, finished.",
     "a": "Client hello, server hello, certificate, finished, encrypted page."
    },
    {
     "q": "An attacker records a TLS 1.3 session and steals the server's private key a month later. Can they read it?",
     "a": "No. The session keys came from ephemeral Diffie-Hellman values that were deleted."
    }
   ],
   "scene": {
    "n": [
     [
      "c",
      "laptop",
      0.4,
      1.5,
      "Client",
      "Offers ciphers and a fresh key share."
     ],
     [
      "s",
      "server",
      9.6,
      1.5,
      "Server",
      "Answers with its own key share."
     ],
     [
      "k",
      "key",
      5,
      0,
      "Session keys",
      "Computed on both sides, never sent."
     ],
     [
      "i",
      "signed",
      9.6,
      3.8,
      "Certificate",
      "Sent only after encryption starts."
     ],
     [
      "r",
      "lock",
      5,
      3.4,
      "Record layer",
      "Seals the data that follows."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "c",
        "t": "s",
        "k": "open",
        "l": "hello + share"
       },
       {
        "f": "s",
        "t": "c",
        "k": "open",
        "l": "hello + share"
       }
      ],
      "Two hellos",
      "Each side sends a public Diffie-Hellman value."
     ],
     [
      [
       {
        "f": "c",
        "t": "k",
        "k": "key",
        "l": "derive"
       },
       {
        "f": "s",
        "t": "k",
        "k": "key",
        "l": "derive"
       }
      ],
      "Keys appear",
      "Both compute the same secret. From here the talk is sealed."
     ],
     [
      [
       {
        "f": "i"
       },
       {
        "f": "s",
        "t": "c",
        "k": "lock",
        "l": "papers + proof"
       }
      ],
      "Prove it",
      "The certificate names the server, and a signature over the whole conversation proves that it holds the key."
     ],
     [
      [
       {
        "f": "c",
        "t": "r",
        "k": "lock",
        "l": "GET /"
       },
       {
        "f": "r",
        "t": "s",
        "k": "lock",
        "l": "GET /"
       }
      ],
      "Sealed records",
      "Each chunk is encrypted and checked. The setup took one round trip."
     ]
    ]
   },
   "intro": "Two machines that have never met need to agree on methods, prove who they are, create fresh keys and confirm that nobody interfered. TLS does all this in one round trip, usually in under a tenth of a second. // People still say *SSL*, the name of its ancestor. Every version of SSL is broken and switched off. What you use is TLS.",
   "obj": [
    "List the steps of a TLS 1.3 handshake",
    "Explain what each step protects",
    "Say why old versions were removed"
   ],
   "code": {
    "h": "Read a cipher suite",
    "t": "TLS 1.3    TLS_AES_128_GCM_SHA256\n           AES-128-GCM seals the data, SHA-256 derives the keys\n\nTLS 1.2    TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256\n           ECDHE  makes the shared secret\n           RSA    signs, proving identity\n           then the same two parts as above"
   },
   "demo": {
    "h": "See your own handshake",
    "s": [
     "Open the lab and step through all eight stages",
     "In Chrome or Edge, open developer tools on a secure site",
     "Find the Security or Privacy and security panel",
     "Read the protocol version, the key exchange and the cipher",
     "Match each of them to a step in the lab"
    ]
   },
   "apps": [
    "Email servers, databases and phone apps all use TLS",
    "VPN products build tunnels on it",
    "Payment terminals use it to reach the bank"
   ],
   "summary": "A TLS handshake agrees on fresh keys, authenticates the server and confirms that nothing was altered. Version 1.3 is faster and safer mostly because it removed weak choices.",
   "take": [
    "Fresh keys come first and identity follows, encrypted",
    "The Finished codes protect the negotiation",
    "Removing options improved security"
   ],
   "reading": [
    "RFC 8446, TLS 1.3",
    "The Illustrated TLS 1.3 Connection by Michael Driscoll",
    "Bulletproof TLS and PKI by Ivan Ristić"
   ],
   "words": 786,
   "mins": 10
  },
  {
   "n": 36,
   "title": "Digital Certificates",
   "desc": "Certificate authorities, X.509 and how a public key gets a name.",
   "keys": "certificate, CA, X.509, Let's Encrypt, CSR, domain validation",
   "lab": null,
   "related": [
    25,
    35,
    37
   ],
   "sections": [
    {
     "h": "What is inside",
     "t": "A web certificate follows the **X.509** format. It holds the domain names, the public key, the issuer, start and end dates, a serial number and permitted uses. The issuer's signature covers all of it. The certificate is public. The matching private key never appears in it and never leaves the server."
    },
    {
     "h": "How it is issued",
     "t": "The owner makes a key pair and sends a signing request with the public key. The **certificate authority** checks control of the domain, for instance by asking for a particular file or DNS record. With the ACME protocol a program does this automatically and renews before expiry. Let's Encrypt issues most of its certificates in seconds with no human involved."
    },
    {
     "h": "Levels of checking",
     "t": "**Domain validation** proves control of the name only. **Organisation** and **extended validation** also check a legal identity, but browsers no longer display these prominently, since few people noticed. Lifetimes are shrinking, from years to 398 days in 2020, with a schedule agreed to reach 47 days by 2029. Short lives limit the harm from a stolen key."
    }
   ],
   "history": [
    {
     "y": "1988",
     "t": "X.509 is published as part of a directory standard."
    },
    {
     "y": "1995",
     "t": "VeriSign is founded and becomes a leading certificate authority."
    },
    {
     "y": "2011",
     "t": "The Dutch authority DigiNotar is breached and later removed from trust stores."
    },
    {
     "y": "2015",
     "t": "Let's Encrypt begins public service with automatic issuance."
    }
   ],
   "terms": [
    {
     "t": "Digital certificate",
     "d": "A signed document that binds a public key to a name."
    },
    {
     "t": "Certificate authority",
     "d": "An organisation trusted to check identities and sign certificates."
    },
    {
     "t": "Certificate signing request",
     "d": "A message asking an authority to certify a public key."
    },
    {
     "t": "ACME",
     "d": "A protocol that automates the issue and renewal of certificates."
    }
   ],
   "check": [
    {
     "q": "Can someone copy your site's certificate?",
     "a": "Yes, and it does them no good, because they cannot sign the handshake without the private key."
    },
    {
     "q": "Why shorten certificate lifetimes?",
     "a": "A stolen key or an outdated ownership check stays useful for less time."
    }
   ],
   "quiz": [
    {
     "q": "What does a certificate bind together?",
     "a": "A name and a public key",
     "w": [
      "A name and a password",
      "Two private keys",
      "An IP and a cookie"
     ],
     "why": "The authority's signature vouches for that link."
    },
    {
     "q": "Who signs a website's certificate?",
     "a": "A certificate authority",
     "w": [
      "The browser",
      "The visitor",
      "The internet provider"
     ],
     "why": "Browsers ship with a list of trusted authorities."
    },
    {
     "q": "What does domain validation check?",
     "a": "Control of the domain",
     "w": [
      "The owner's bank account",
      "The quality of the site",
      "The visitor's identity"
     ],
     "why": "It confirms only that the requester controls the name."
    },
    {
     "q": "Where should the private key be?",
     "a": "Only on the server or in its key hardware",
     "w": [
      "In the certificate",
      "At the certificate authority",
      "In the certificate, next to the public key"
     ],
     "why": "The authority never needs to see it."
    },
    {
     "q": "What does ACME do?",
     "a": "Automates issue and renewal",
     "w": [
      "Encrypts files on the server",
      "Blocks malware",
      "Stores passwords"
     ],
     "why": "Let's Encrypt created it for this purpose."
    }
   ],
   "practice": [
    {
     "q": "A certificate lists only www.school.example. What happens when you visit school.example?",
     "a": "The names do not match, so the browser shows a warning."
    },
    {
     "q": "Why must a signing request itself be signed with the requester's private key?",
     "a": "It proves that the requester holds the private key for the public key being certified."
    }
   ],
   "scene": {
    "n": [
     [
      "o",
      "person",
      0.4,
      0,
      "Site owner",
      "Makes a key pair."
     ],
     [
      "k",
      "key",
      0.4,
      3.2,
      "Private key",
      "Stays on the server."
     ],
     [
      "a",
      "shield",
      5,
      0,
      "Certificate authority",
      "Checks and signs."
     ],
     [
      "d",
      "book",
      5,
      3.2,
      "DNS or web file",
      "Where control of the domain is proved."
     ],
     [
      "c",
      "signed",
      9.6,
      1.6,
      "Certificate",
      "Name plus public key plus signature."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "o",
        "t": "a",
        "k": "open",
        "l": "public key"
       }
      ],
      "Request",
      "The owner sends the public key and asks for a certificate for school.example."
     ],
     [
      [
       {
        "f": "a",
        "t": "o",
        "k": "open",
        "l": "put this code up"
       },
       {
        "f": "o",
        "t": "d",
        "k": "open",
        "l": "code 7Kx"
       }
      ],
      "The challenge",
      "Place this code on your domain. Only someone who controls it can."
     ],
     [
      [
       {
        "f": "a",
        "t": "d",
        "k": "open",
        "l": "code there?"
       }
      ],
      "Check",
      "The authority looks for the code. The private key is never requested."
     ],
     [
      [
       {
        "f": "a",
        "t": "c",
        "k": "key",
        "l": "signs"
       },
       {
        "f": "c",
        "t": "o",
        "k": "open",
        "l": "certificate"
       }
      ],
      "Issue",
      "The authority signs the name and public key together. The server can now introduce itself."
     ]
    ]
   },
   "intro": "Public-key encryption has a gap. You can lock a message with a key, but whose key is it? A **certificate** is a signed statement that fills the gap: *this public key belongs to example.com, valid until March.* // It works like a passport. You trust the traveller because you trust the office that issued the document.",
   "obj": [
    "Read the main fields of a certificate",
    "Describe how one is issued",
    "Compare validation levels"
   ],
   "code": {
    "h": "The important fields",
    "t": "Subject:       CN = school.example\nAlt names:     school.example, www.school.example\nIssuer:        Example CA R3\nValid:         2 Jan 2027 to 2 Apr 2027\nPublic key:    EC, P-256\nUsage:         Digital Signature, TLS Web Server Authentication\nSignature:     made by the issuer over everything above    (invented sample)"
   },
   "demo": {
    "h": "Compare three certificates",
    "s": [
     "Open the certificate of a bank, a news site and a small blog",
     "Write down the issuer and dates of each",
     "Look for the list of alternative names",
     "Find which key type each uses",
     "Decide which would limit the damage most if its key were stolen today"
    ]
   },
   "apps": [
    "Companies issue internal certificates to laptops and printers",
    "Signed apps carry developer certificates",
    "E-passports hold data signed by the issuing country"
   ],
   "summary": "A certificate links a public key to a domain under an authority's signature. Issuing is now mostly automatic and lifetimes are getting shorter to reduce the damage from mistakes.",
   "take": [
    "A certificate is public and its key is not",
    "Domain validation proves control, not honesty",
    "Automation made HTTPS universal"
   ],
   "reading": [
    "RFC 5280, X.509 profile",
    "RFC 8555, ACME",
    "Let's Encrypt, Challenge Types"
   ],
   "words": 760,
   "mins": 10
  },
  {
   "n": 37,
   "title": "Certificate Verification",
   "desc": "Trust chains, root stores and the checks behind every padlock.",
   "keys": "trust chain, root CA, intermediate, revocation, OCSP, CT log",
   "lab": null,
   "related": [
    36,
    67,
    39
   ],
   "sections": [
    {
     "h": "The chain",
     "t": "A site's certificate is signed by an **intermediate** authority, whose certificate is signed by a **root**. Your device already holds a **root store** of about a hundred to a hundred and fifty trusted roots. The browser climbs the chain until it reaches one. Root keys are kept offline in guarded rooms, and intermediates do the daily signing, so an intermediate can be replaced without replacing trust on every device."
    },
    {
     "h": "The checks",
     "t": "Does the name match the address? Is today between the start and end dates? Is each signature valid? Is each certificate allowed to do its job? Has it been revoked? Does the server hold the private key? Any failure stops the page. An expired date is often carelessness. A wrong name or unknown issuer could be an attack."
    },
    {
     "h": "Watching the watchers",
     "t": "Any trusted authority could sign a certificate for any domain, so one bad authority threatens everyone. After DigiNotar, **Certificate Transparency** was created. Authorities must record certificates in public append-only logs, and browsers require proof of logging. Domain owners can watch the logs for certificates they never requested. **Revocation** is weaker in practice, so browsers push their own lists of revoked certificates."
    }
   ],
   "history": [
    {
     "y": "2011",
     "t": "Fake certificates from DigiNotar are used against people in Iran."
    },
    {
     "y": "2013",
     "t": "Google proposes Certificate Transparency in RFC 6962."
    },
    {
     "y": "2017",
     "t": "Browsers begin withdrawing trust from Symantec's certificates."
    },
    {
     "y": "2018",
     "t": "Chrome requires transparency logging for newly issued certificates."
    }
   ],
   "terms": [
    {
     "t": "Root certificate",
     "d": "A self-signed certificate trusted because it is installed on your device."
    },
    {
     "t": "Intermediate certificate",
     "d": "A certificate that links a site's certificate to a root."
    },
    {
     "t": "Revocation",
     "d": "Declaring a certificate invalid before its end date."
    },
    {
     "t": "Certificate Transparency",
     "d": "Public logs that record issued certificates so mistakes can be noticed."
    }
   ],
   "check": [
    {
     "q": "Why trust a root that signs itself?",
     "a": "The signature proves nothing. Trust comes from the software maker who placed it in your root store."
    },
    {
     "q": "Why is a wrong system clock enough to break websites?",
     "a": "Certificates look expired or not yet valid if the device has the wrong date."
    }
   ],
   "quiz": [
    {
     "q": "Where does a trust chain end?",
     "a": "At a root in your device's store",
     "w": [
      "At the server that sent the page",
      "At your internet provider",
      "At the DNS server"
     ],
     "why": "The browser needs an anchor that it already trusts."
    },
    {
     "q": "Why use intermediates?",
     "a": "Root keys can stay offline",
     "w": [
      "They are cheaper",
      "They encrypt faster",
      "They hide the site name"
     ],
     "why": "If an intermediate is compromised, only it has to be replaced."
    },
    {
     "q": "What does Certificate Transparency provide?",
     "a": "Public evidence of issued certificates",
     "w": [
      "Secret backups",
      "A private copy of every website's key",
      "Stronger keys"
     ],
     "why": "Owners can spot certificates they did not request."
    },
    {
     "q": "A warning says the name does not match. The safest action is to",
     "a": "stop and check the address",
     "w": [
      "continue quickly",
      "turn off the antivirus",
      "reload ten times"
     ],
     "why": "It could be interception or a fake site."
    },
    {
     "q": "What was the lesson of DigiNotar?",
     "a": "One bad authority can endanger every domain",
     "w": [
      "Long keys are unsafe",
      "Browsers should not use certificates",
      "DNS is unnecessary"
     ],
     "why": "Any trusted root can sign for any name."
    }
   ],
   "practice": [
    {
     "q": "A chain shows a valid site certificate signed by an intermediate that expired yesterday. Is the site trusted?",
     "a": "Not by that chain. The browser fails unless another valid path to a root exists."
    },
    {
     "q": "Your company laptop accepts a certificate that your home phone rejects for the same site. Give a likely reason.",
     "a": "The company has installed its own root on the laptop, perhaps for an internal site or to inspect traffic."
    }
   ],
   "scene": {
    "n": [
     [
      "s",
      "server",
      0.4,
      0,
      "Site",
      "Presents its certificate."
     ],
     [
      "l",
      "signed",
      3.6,
      1.7,
      "Site certificate",
      "Signed by the intermediate."
     ],
     [
      "i",
      "signed",
      6.8,
      0,
      "Intermediate",
      "Signed by the root."
     ],
     [
      "r",
      "shield",
      10,
      1.7,
      "Root",
      "Already on your device."
     ],
     [
      "g",
      "scroll",
      3.6,
      3.8,
      "Public log",
      "Lists every certificate issued."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "s",
        "t": "l",
        "k": "open",
        "l": "name, dates"
       }
      ],
      "Start at the site",
      "The name matches the address bar and the dates include today."
     ],
     [
      [
       {
        "f": "l",
        "t": "i",
        "k": "open",
        "l": "who signed?"
       }
      ],
      "Climb one step",
      "The browser checks the intermediate's signature on the site's certificate."
     ],
     [
      [
       {
        "f": "i",
        "t": "r",
        "k": "open",
        "l": "who signed?"
       },
       {
        "f": "r"
       }
      ],
      "Reach the anchor",
      "The root is in the device's own store. The chain holds."
     ],
     [
      [
       {
        "f": "l",
        "t": "g",
        "k": "open",
        "l": "logged?"
       },
       {
        "f": "g"
       }
      ],
      "Look in the log",
      "Issued certificates are public. A fake one for your domain can be seen by you."
     ]
    ]
   },
   "intro": "When a site shows its certificate, your browser runs an inspection before the page appears. It checks the name, the dates, the signature, the signer's signature and more. All of it takes a few milliseconds. // When one check fails you see a full-page warning. This chapter explains what the browser is trying to tell you.",
   "obj": [
    "Follow a chain to its root",
    "List the checks a browser makes",
    "Explain certificate transparency"
   ],
   "code": {
    "h": "Climbing the chain",
    "t": "school.example          signed by  Example Intermediate R3\nExample Intermediate R3 signed by  Example Root X1\nExample Root X1         signed by  itself, found in the root store\n\nname matches?     yes      dates valid?     yes\nsignatures ok?    yes      logged?          yes     -> show the page"
   },
   "demo": {
    "h": "Meet a safe failure",
    "s": [
     "Visit expired.badssl.com, a site made for testing",
     "Read the warning and its error code",
     "Go back and do not continue",
     "Visit wrong.host.badssl.com and compare the message",
     "Write one sentence on what each warning means for a real site"
    ]
   },
   "apps": [
    "Browsers and operating systems each manage a root store",
    "Companies add their own root to staff laptops for internal sites",
    "Monitoring services alert owners to new certificates for their names"
   ],
   "summary": "Browsers trust a site by climbing a chain of signatures to a root they already hold and checking names, dates and permissions. Public logs keep the authorities honest.",
   "take": [
    "Trust starts with the root store on your device",
    "Each failed check has its own meaning",
    "Transparency logs reveal bad certificates"
   ],
   "reading": [
    "RFC 9162, Certificate Transparency Version 2.0",
    "Mozilla Root Store Policy",
    "badssl.com, a collection of test certificates"
   ],
   "words": 817,
   "mins": 10
  },
  {
   "n": 38,
   "title": "Secure Web Browsing",
   "desc": "How browsers contain hostile pages, and the habits that help them.",
   "keys": "browser security, same-origin policy, sandbox, XSS, CSP, extension",
   "lab": null,
   "related": [
    33,
    34,
    63
   ],
   "sections": [
    {
     "h": "Walls between sites",
     "t": "An **origin** is the scheme, host and port together, such as `https://bank.example`. The **same-origin policy** stops a script from one origin reading pages of another. So a page of games in one tab cannot read your mail in the next. Browsers also run each site in its own **sandboxed** process, which has little access to your computer."
    },
    {
     "h": "When a site betrays itself",
     "t": "In **cross-site scripting**, or XSS, an attacker gets their script into an honest site, for example in a comment that the site displays without cleaning. The browser sees code from the trusted origin and gives it full rights there. Sites defend by escaping what users type and by sending a **Content Security Policy** that lists which scripts may run."
    },
    {
     "h": "What you can do",
     "t": "Update promptly, since most real attacks use flaws that are already fixed. Treat extensions as programs that can read every page, and remove the ones you do not use. Be careful with pages that ask for notifications. Check the address before you type a password. A private window clears local history. It does not hide you from the site or your provider."
    }
   ],
   "history": [
    {
     "y": "1995",
     "t": "Netscape introduces JavaScript and, with it, the same-origin policy."
    },
    {
     "y": "2005",
     "t": "The Samy worm spreads across MySpace through cross-site scripting."
    },
    {
     "y": "2008",
     "t": "Chrome launches with each tab in a sandboxed process."
    },
    {
     "y": "2018",
     "t": "Site isolation is turned on by default in Chrome on desktops after the Spectre flaw."
    }
   ],
   "terms": [
    {
     "t": "Origin",
     "d": "The scheme, host and port that identify a site to the browser."
    },
    {
     "t": "Same-origin policy",
     "d": "The rule that scripts may read data only from their own origin."
    },
    {
     "t": "Sandbox",
     "d": "A restricted environment that limits what a program can reach."
    },
    {
     "t": "Cross-site scripting",
     "d": "Injecting an attacker's script into a trusted site's page."
    }
   ],
   "check": [
    {
     "q": "Why is an extension more powerful than a web page?",
     "a": "You may grant it permission to read and change pages on every site, which the same-origin policy denies to ordinary pages."
    },
    {
     "q": "Does a private window make you anonymous?",
     "a": "No. It avoids storing history on your device. Sites and networks still see your address."
    }
   ],
   "quiz": [
    {
     "q": "Do https://a.example and http://a.example share an origin?",
     "a": "No, the scheme differs",
     "w": [
      "Yes, the host is the same",
      "Only on phones",
      "Only if cookies match"
     ],
     "why": "Scheme, host and port must all match."
    },
    {
     "q": "How does XSS get its power?",
     "a": "The script runs with the trusted site's origin",
     "w": [
      "The script finds a hole in the browser's sandbox",
      "It guesses the password",
      "It changes DNS"
     ],
     "why": "The browser cannot tell it from the site's own code."
    },
    {
     "q": "Which is safer for showing user text?",
     "a": "textContent",
     "w": [
      "innerHTML",
      "eval",
      "document.write"
     ],
     "why": "It treats the text as text and never as code."
    },
    {
     "q": "What does a sandbox do?",
     "a": "Limits the damage a hostile page can do",
     "w": [
      "Checks every download for known viruses",
      "Blocks all scripts",
      "Saves passwords"
     ],
     "why": "Even a broken page stays in a small box."
    },
    {
     "q": "Which habit removes the most risk?",
     "a": "Installing updates promptly",
     "w": [
      "Using a private window",
      "Deleting history daily",
      "Changing the theme"
     ],
     "why": "Most attacks rely on known, fixed flaws."
    }
   ],
   "practice": [
    {
     "q": "A page at https://shop.example wants to read https://bank.example/balance with a script. What stops it?",
     "a": "The same-origin policy. The bank would have to allow it with specific headers."
    },
    {
     "q": "A free extension asks to read and change all your data on all websites. List two questions to ask.",
     "a": "Does its function need this access? Who maintains it, and has it changed hands recently?"
    }
   ],
   "scene": {
    "n": [
     [
      "g",
      "laptop",
      0.4,
      0,
      "Game page",
      "A stranger's program."
     ],
     [
      "w",
      "wall",
      4,
      1.6,
      "Same-origin wall",
      "Keeps sites from reading each other."
     ],
     [
      "b",
      "server",
      8,
      0,
      "Bank page",
      "Open in the next tab."
     ],
     [
      "c",
      "letter",
      4,
      3.8,
      "Comment box",
      "Text typed by any visitor."
     ],
     [
      "y",
      "person",
      9.8,
      3.2,
      "You",
      "Logged in to both."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "g",
        "t": "w",
        "k": "bad",
        "l": "read balance?"
       },
       {
        "f": "w"
       }
      ],
      "Blocked",
      "The game's script asks for the bank's page. The origins differ, so the answer is no."
     ],
     [
      [
       {
        "f": "c",
        "t": "b",
        "k": "open",
        "l": "nice post!"
       }
      ],
      "A comment",
      "The bank's forum displays what visitors write. That is normal."
     ],
     [
      [
       {
        "f": "c",
        "t": "b",
        "k": "bad",
        "l": "<script>"
       }
      ],
      "A hidden script",
      "If the site shows it without cleaning, the browser runs it as the bank's own code."
     ],
     [
      [
       {
        "f": "b",
        "t": "y",
        "k": "open",
        "l": "safe text"
       },
       {
        "f": "b"
       }
      ],
      "Escape everything",
      "Shown as plain text the script does nothing. A content policy adds a second wall."
     ]
    ]
   },
   "intro": "Every page you open is a program written by a stranger, and it starts running at once. That this is usually safe is one of the great achievements of modern software. // The browser keeps pages apart from each other and away from your files. Some gaps remain, and you can close most of them.",
   "obj": [
    "Explain the same-origin policy and sandboxing",
    "Describe cross-site scripting",
    "Set up a safer browser"
   ],
   "code": {
    "h": "Displaying a comment safely",
    "t": "// Dangerous: runs any script hidden in the comment\nbox.innerHTML = comment;\n\n// Safe: shown as plain text\nbox.textContent = comment;\n\n// Extra wall, sent by the server as a header\nContent-Security-Policy: script-src 'self'"
   },
   "demo": {
    "h": "Ten-minute browser check",
    "s": [
     "Open the browser's About page and install any update",
     "List your extensions and remove those you did not use this month",
     "Open the site permissions and withdraw notifications you do not want",
     "Turn on the setting that always uses secure connections",
     "Check that your saved passwords have a device lock"
    ]
   },
   "apps": [
    "Banks log you out after a short time to limit stolen sessions",
    "Ad blockers also stop some malicious adverts",
    "Schools and offices manage browser policy centrally"
   ],
   "summary": "Browsers contain untrusted code with origins, sandboxes and policies. Injected scripts, over-powerful extensions and missing updates are the main ways through.",
   "take": [
    "Origins keep sites apart",
    "Treat extensions as trusted software",
    "Updating is the best single habit"
   ],
   "reading": [
    "The Tangled Web by Michal Zalewski",
    "OWASP Cross Site Scripting Prevention Cheat Sheet",
    "MDN Web Docs, Same-origin policy"
   ],
   "words": 805,
   "mins": 10
  },
  {
   "n": 39,
   "title": "Man-in-the-Middle Attacks",
   "desc": "How interception works in concept, and how to notice and prevent it.",
   "keys": "MITM, interception, ARP spoofing, evil twin, rogue Wi-Fi, pinning",
   "lab": null,
   "related": [
    30,
    37,
    32
   ],
   "sections": [
    {
     "h": "Getting in between",
     "t": "An attacker needs a place on the path. A fake Wi-Fi hotspot with a familiar name, called an **evil twin**, invites devices to join. On a local network, false address messages can redirect traffic through another machine. A poisoned DNS answer or a compromised home router does the same at a larger scale."
    },
    {
     "h": "Why encryption alone is not enough",
     "t": "Suppose both sides use Diffie-Hellman with no proof of identity. The middleman runs one exchange with Asha and another with the bank. Each connection is perfectly encrypted, to him. The missing ingredient is **authentication**. With certificates, he must show a certificate for the bank's name signed by a trusted authority, and he does not have one."
    },
    {
     "h": "What defends you",
     "t": "Browsers check certificates, HSTS blocks the fall back to HTTP, and some apps **pin** the expected key. People weaken this in two ways: by clicking through warnings and by installing an unknown root certificate because a Wi-Fi page asked. If a warning appears on a network you do not control, leave it and use mobile data."
    }
   ],
   "history": [
    {
     "y": "2009",
     "t": "The sslstrip tool shows how easily users who start on plain HTTP can be intercepted."
    },
    {
     "y": "2011",
     "t": "Fake DigiNotar certificates allow interception of Gmail users."
    },
    {
     "y": "2015",
     "t": "Lenovo laptops are found to ship with Superfish, software that inserted its own root certificate."
    },
    {
     "y": "2017",
     "t": "The KRACK research shows weaknesses in WPA2 Wi-Fi."
    }
   ],
   "terms": [
    {
     "t": "Man-in-the-middle",
     "d": "An attacker who secretly relays and may alter messages between two parties."
    },
    {
     "t": "Evil twin",
     "d": "A fake Wi-Fi network that imitates a trusted one."
    },
    {
     "t": "Certificate pinning",
     "d": "An app accepting only a particular key or authority for its server."
    },
    {
     "t": "Active attack",
     "d": "An attack that changes or injects messages, not only listens."
    }
   ],
   "check": [
    {
     "q": "How can two encrypted links still be unsafe?",
     "a": "Each link ends at the attacker, who holds both keys."
    },
    {
     "q": "Does a VPN remove the risk?",
     "a": "It moves it. Local attackers are shut out, but you now trust the VPN provider with that traffic."
    }
   ],
   "quiz": [
    {
     "q": "What is the key defence against interception?",
     "a": "Authenticating the other party",
     "w": [
      "Longer passwords",
      "Using a longer encryption key",
      "Compressing data"
     ],
     "why": "Encryption to an unknown party protects nobody."
    },
    {
     "q": "An evil twin is",
     "a": "a fake Wi-Fi network with a trusted name",
     "w": [
      "a duplicate certificate",
      "a second device with the same IP address",
      "a second browser tab"
     ],
     "why": "Devices may join it automatically."
    },
    {
     "q": "A cafe page asks you to install a certificate to get online. You should",
     "a": "refuse and use another connection",
     "w": [
      "install it",
      "install it and remove it later",
      "enter your email first"
     ],
     "why": "It would let the network read your secure traffic."
    },
    {
     "q": "What did Superfish do?",
     "a": "Added its own trusted root to laptops",
     "w": [
      "Encrypted files for ransom",
      "Recorded passwords typed on the keyboard",
      "Guessed PINs"
     ],
     "why": "It could then intercept secure pages to insert adverts."
    },
    {
     "q": "Which app feature helps two friends detect interception?",
     "a": "Comparing a safety code in person",
     "w": [
      "A profile photo",
      "Read receipts",
      "Seeing that a message has two ticks"
     ],
     "why": "Different codes would show that keys had been swapped."
    }
   ],
   "practice": [
    {
     "q": "Asha's app connects through a middleman who owns no certificate for the bank. What does she see?",
     "a": "A certificate error, or the app refuses to connect. She should not continue."
    },
    {
     "q": "Why is a changed account number in a plain email so hard to notice?",
     "a": "Ordinary email does not prove integrity to the reader. Confirm payment details by calling a known number."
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
      "Joins the free Wi-Fi."
     ],
     [
      "m",
      "spy",
      5,
      1.6,
      "Middleman",
      "Runs a network named CafeFree."
     ],
     [
      "b",
      "server",
      9.6,
      0,
      "Bank",
      "Sees an ordinary customer."
     ],
     [
      "c",
      "signed",
      9.6,
      3.2,
      "Bank certificate",
      "Only the bank holds its private key."
     ],
     [
      "w",
      "shield",
      0.4,
      3.2,
      "Browser check",
      "Tests the certificate before showing the page."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "a",
        "t": "m",
        "k": "bad",
        "l": "hello bank"
       },
       {
        "f": "m",
        "t": "b",
        "k": "open",
        "l": "hello bank"
       }
      ],
      "In between",
      "Asha's messages reach the bank through a stranger. Nobody notices."
     ],
     [
      [
       {
        "f": "a",
        "t": "m",
        "k": "bad",
        "l": "key 1"
       },
       {
        "f": "m",
        "t": "b",
        "k": "bad",
        "l": "key 2"
       }
      ],
      "Two sealed links",
      "Without proof of identity he agrees a separate key with each side and reads everything."
     ],
     [
      [
       {
        "f": "b",
        "t": "c",
        "k": "open",
        "l": "proof"
       },
       {
        "f": "m",
        "t": "w",
        "k": "bad",
        "l": "proof?"
       }
      ],
      "Ask for papers",
      "The browser demands a signature that only the bank can make. He cannot produce it."
     ],
     [
      [
       {
        "f": "w",
        "t": "a",
        "k": "open",
        "l": "stop"
       },
       {
        "f": "w"
       }
      ],
      "The warning",
      "The page is blocked. Clicking through would hand him the connection."
     ]
    ]
   },
   "intro": "Asha believes she is talking to her bank. The bank believes it is talking to Asha. Both are talking to someone in between, who passes the messages along and reads them, or changes one digit. // The victim of a **man-in-the-middle** attack sees nothing wrong. That is why the defence has to be automatic, and why certificate warnings matter so much.",
   "obj": [
    "Describe the general shape of the attack",
    "Explain why authentication defeats it",
    "Respond correctly to warning signs"
   ],
   "code": {
    "h": "Unauthenticated and authenticated exchange",
    "t": "no proof of identity\n  Asha  <-- key 1 -->  Mallory  <-- key 2 -->  Bank\n  both links are encrypted; Mallory reads everything\n\nwith a certificate\n  Asha  <-- signature by bank.example? -->  Mallory\n  Mallory cannot sign  ->  the browser stops"
   },
   "demo": {
    "h": "Rehearse the warning",
    "s": [
     "With a partner, play a user and a bank passing sealed notes",
     "A third person carries the notes and may reseal them",
     "First play with no proof of identity and see whether they are caught",
     "Then agree beforehand on a secret mark that only the bank can make",
     "Play again and note where the carrier fails"
    ]
   },
   "apps": [
    "Offices inspect traffic openly on managed devices using their own root",
    "Messaging apps offer a code to compare in person",
    "Travellers use a VPN to protect the first stretch over hotel Wi-Fi"
   ],
   "summary": "A middleman relays messages while each side thinks it has a direct line. Verified identity breaks the trick, so warnings deserve respect and unknown root certificates should never be installed.",
   "take": [
    "Encryption without identity can be encryption to the attacker",
    "Leave a network that causes certificate warnings",
    "Confirm payment changes by another channel"
   ],
   "reading": [
    "Bulletproof TLS and PKI by Ivan Ristić, chapter on attacks",
    "Security Engineering by Ross Anderson, chapter 4",
    "CERT-In advisories on public Wi-Fi safety"
   ],
   "words": 852,
   "mins": 11
  },
  {
   "n": 40,
   "title": "End-to-End Encryption",
   "desc": "Messages that only the two ends can read, not even the company in the middle.",
   "keys": "E2EE, Signal Protocol, double ratchet, safety number, metadata, backup",
   "lab": "dh",
   "related": [
    30,
    49,
    34
   ],
   "sections": [
    {
     "h": "Keys at the ends",
     "t": "Each phone makes its own key pairs and uploads only the public halves. To write to Ravi, your app fetches his public keys and derives a shared secret that the server cannot compute. This works even if Ravi is offline, because his phone left a supply of one-time public keys in advance."
    },
    {
     "h": "The double ratchet",
     "t": "The Signal Protocol changes the message key every time. One ratchet hashes the key forward for each message, so an old key cannot be recovered from a new one. The other mixes in a fresh Diffie-Hellman exchange whenever a reply arrives, so the chat heals even after a key leaks. Keys are deleted after use."
    },
    {
     "h": "What remains exposed",
     "t": "The two ends are still the ends. Someone with your unlocked phone reads everything, and so does the person you wrote to. The service may still see **metadata**: who, when, how often. Cloud backups can hold unencrypted copies unless you switch on protected backup. And the server hands out public keys, so compare **safety numbers** if the stakes are high."
    }
   ],
   "history": [
    {
     "y": "2004",
     "t": "Off-the-Record Messaging introduces fresh keys and deniability for chat."
    },
    {
     "y": "2013",
     "t": "Trevor Perrin and Moxie Marlinspike develop the double ratchet."
    },
    {
     "y": "2016",
     "t": "WhatsApp completes end-to-end encryption for all its users."
    },
    {
     "y": "2023",
     "t": "Signal adds a quantum-resistant step to its key agreement."
    }
   ],
   "terms": [
    {
     "t": "End-to-end encryption",
     "d": "Encryption in which only the communicating devices hold the keys."
    },
    {
     "t": "Double ratchet",
     "d": "A method that renews keys with every message and reply."
    },
    {
     "t": "Safety number",
     "d": "A short code two people compare to confirm their keys."
    },
    {
     "t": "Metadata",
     "d": "Information about a message, such as sender, time and size."
    }
   ],
   "check": [
    {
     "q": "Why does the server need public keys at all?",
     "a": "So people can start a chat without exchanging keys in person. The risk of false keys is why safety numbers exist."
    },
    {
     "q": "What does healing after a compromise mean?",
     "a": "A new Diffie-Hellman exchange brings fresh secrecy, so a stolen old key stops working for later messages."
    }
   ],
   "quiz": [
    {
     "q": "In end-to-end encryption the server can",
     "a": "deliver messages but not read them",
     "w": [
      "read messages when asked",
      "change messages unnoticed",
      "read messages but not change them"
     ],
     "why": "It never holds the message keys."
    },
    {
     "q": "What does the double ratchet provide?",
     "a": "A new key for every message",
     "w": [
      "A copy of each key on the server",
      "Longer messages",
      "A public log"
     ],
     "why": "Old and future messages are protected separately."
    },
    {
     "q": "Which stays visible to the service?",
     "a": "Who messaged whom and when",
     "w": [
      "The text",
      "Photos sent in the chat",
      "Voice content"
     ],
     "why": "This is metadata, and policies on keeping it differ."
    },
    {
     "q": "Why compare safety numbers?",
     "a": "To be sure nobody swapped the keys",
     "w": [
      "To improve speed",
      "To recover messages",
      "To restore messages after losing a phone"
     ],
     "why": "It defeats an impostor placed at the server."
    },
    {
     "q": "What can defeat end-to-end encryption most simply?",
     "a": "Access to an unlocked phone",
     "w": [
      "A faster network",
      "A longer message",
      "A server that is run in another country"
     ],
     "why": "The message is readable at each end by design."
    }
   ],
   "practice": [
    {
     "q": "A company says chats are encrypted in transit and at rest. Is that end-to-end?",
     "a": "No. The company may still hold the keys and read the messages on its servers."
    },
    {
     "q": "You get a new phone and your old messages do not appear. Explain why that is a sign of good design.",
     "a": "The keys lived only on the old device. If the company could restore everything unaided, it could also read it."
    }
   ],
   "scene": {
    "n": [
     [
      "a",
      "phone",
      0.4,
      0.6,
      "Asha's phone",
      "Makes and guards its own keys."
     ],
     [
      "s",
      "cloud",
      5,
      0.6,
      "Chat service",
      "Delivers sealed boxes. Holds no key."
     ],
     [
      "b",
      "phone",
      9.6,
      0.6,
      "Ravi's phone",
      "The only other place the message opens."
     ],
     [
      "k",
      "key",
      5,
      3,
      "Next key",
      "Every message uses a new one."
     ],
     [
      "m",
      "list",
      9.6,
      3.4,
      "Metadata",
      "Who, when and how big."
     ]
    ],
    "s": [
     [
      [
       {
        "f": "b",
        "t": "s",
        "k": "open",
        "l": "public keys"
       },
       {
        "f": "s",
        "t": "a",
        "k": "open",
        "l": "public keys"
       }
      ],
      "Fetch keys",
      "Ravi's phone left public keys with the service. Asha's phone uses them to form a shared secret."
     ],
     [
      [
       {
        "f": "a",
        "t": "s",
        "k": "lock",
        "l": "x8Kq"
       },
       {
        "f": "s",
        "t": "b",
        "k": "lock",
        "l": "x8Kq"
       }
      ],
      "Sealed all the way",
      "The service passes on a box it cannot open."
     ],
     [
      [
       {
        "f": "a",
        "t": "k",
        "k": "key",
        "l": "hash forward"
       },
       {
        "f": "b",
        "t": "k",
        "k": "key",
        "l": "mix in"
       }
      ],
      "Turn the ratchet",
      "The key is used once, changed and deleted. A stolen key opens one message, not the history."
     ],
     [
      [
       {
        "f": "s",
        "t": "m",
        "k": "open",
        "l": "A to B 18:42"
       }
      ],
      "What still shows",
      "The service cannot read the letter, but it can see the envelope."
     ]
    ]
   },
   "intro": "HTTPS protects a message from your phone to the company's server. There it is unlocked, processed and locked again for the next leg. The company, or anyone who breaks into it, can read it. // **End-to-end encryption** keeps the message sealed the whole way. The server carries it as a postal van carries a locked box, with no key on board.",
   "obj": [
    "Tell transport encryption from end-to-end",
    "Outline how keys are refreshed",
    "List what end-to-end does not protect"
   ],
   "code": {
    "h": "Who holds a key at each stage?",
    "t": "                    phone   server   phone\nplain HTTP           reads   reads    reads    and the network too\nHTTPS chat           reads   reads    reads\nend-to-end chat      reads   -----    reads\n\nserver's view:  from A, to B, 18:42, 312 bytes, x8Kq0v..."
   },
   "demo": {
    "h": "Verify a friend",
    "s": [
     "Open an end-to-end encrypted chat with a friend who is beside you",
     "Find the encryption or safety number screen for that contact",
     "Compare the numbers aloud or scan the code",
     "Check whether your chat backup is encrypted",
     "Discuss what the app's operator still knows about the two of you"
    ]
   },
   "apps": [
    "Signal, WhatsApp and iMessage protect personal chats by default",
    "Some video services offer it as a meeting option",
    "Password managers sync vaults that the company cannot open"
   ],
   "summary": "End-to-end encryption leaves the service with sealed messages and no key. It relies on device security, verified keys and protected backups, and it does not hide metadata.",
   "take": [
    "Only the ends hold keys",
    "Keys change with every message",
    "Backups and devices are the usual weak points"
   ],
   "reading": [
    "Signal, The Double Ratchet Algorithm specification",
    "Signal, The X3DH Key Agreement Protocol",
    "EFF, Surveillance Self-Defense"
   ],
   "words": 835,
   "mins": 10
  }
 ],
 "title": "Internet Security & HTTPS",
 "level": "Intermediate",
 "desc": "How a web request travels, who can see it, and how TLS, certificates and browsers protect it.",
 "objectives": [
  "Follow a request from browser to server",
  "Explain the TLS handshake and certificates",
  "Recognise interception and its warnings"
 ],
 "prereq": [
  "Public-key ideas, from chapters 25 to 30",
  "Everyday use of a web browser"
 ],
 "outcomes": [
  "Read a certificate in your browser",
  "Explain what the padlock does and does not promise",
  "Describe how end-to-end encryption differs from HTTPS"
 ]
});
