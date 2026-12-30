/* Made by make.js from content.json and words.json. Change those. */
window.ONB = {
 "version": "3",
 "groups": [
  {
   "id": "company",
   "title": "Your company",
   "who": "Founder, finance or legal",
   "intro": "For the agreement, and so that we know which rules apply to you.",
   "questions": [
    {
     "id": "legal_name",
     "label": "Legal name of the company",
     "help": "",
     "type": "text",
     "required": true,
     "show": null,
     "use": "It goes into the agreement and becomes the name of your organisation in OneGRC.",
     "who": "Founder",
     "company": true,
     "number": "1.1"
    },
    {
     "id": "brand",
     "label": "Name you trade under, if it is another one",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We use the name that your staff know.",
     "who": "Founder",
     "number": "1.2"
    },
    {
     "id": "incorporated",
     "label": "Country where the company is registered",
     "help": "",
     "type": "text",
     "required": true,
     "show": null,
     "use": "The agreement and the tax on the invoice depend on it.",
     "who": "Founder",
     "number": "1.3"
    },
    {
     "id": "industry",
     "label": "Industry",
     "help": "",
     "type": "one",
     "required": true,
     "show": null,
     "use": "Banks, insurers and other regulated firms get further questions about their rules.",
     "who": "Founder",
     "options": [
      {
       "value": "bank",
       "label": "Bank"
      },
      {
       "value": "nbfc",
       "label": "Non-banking financial company (NBFC)"
      },
      {
       "value": "fintech",
       "label": "Fintech or payments"
      },
      {
       "value": "capital",
       "label": "Broker, fund or other capital market firm"
      },
      {
       "value": "insurance",
       "label": "Insurance"
      },
      {
       "value": "health",
       "label": "Health care"
      },
      {
       "value": "software",
       "label": "Software or IT services"
      },
      {
       "value": "commerce",
       "label": "Retail or e-commerce"
      },
      {
       "value": "manufacturing",
       "label": "Manufacturing"
      },
      {
       "value": "education",
       "label": "Education"
      },
      {
       "value": "public",
       "label": "Government or public body"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      }
     ],
     "number": "1.4"
    },
    {
     "id": "countries",
     "label": "Where do you have offices, staff or customers?",
     "help": "",
     "type": "many",
     "required": true,
     "show": null,
     "use": "Each region has rules of its own.",
     "who": "Founder",
     "options": [
      {
       "value": "in",
       "label": "India"
      },
      {
       "value": "eu",
       "label": "European Union"
      },
      {
       "value": "uk",
       "label": "United Kingdom"
      },
      {
       "value": "us",
       "label": "United States"
      },
      {
       "value": "me",
       "label": "Middle East"
      },
      {
       "value": "sg",
       "label": "Singapore"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      }
     ],
     "number": "1.5"
    },
    {
     "id": "gstin",
     "label": "GSTIN",
     "help": "Leave this empty if the business is a sole proprietorship: its GSTIN contains a person's PAN.",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "countries",
        "has": [
         "in"
        ]
       }
      ]
     },
     "use": "It goes on the invoice.",
     "who": "Finance",
     "number": "1.6"
    },
    {
     "id": "cin",
     "label": "Corporate Identification Number (CIN)",
     "help": "",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "countries",
        "has": [
         "in"
        ]
       }
      ]
     },
     "use": "It goes into the agreement.",
     "who": "Finance",
     "number": "1.7"
    },
    {
     "id": "address",
     "label": "Registered address",
     "help": "",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "It goes into the agreement.",
     "who": "Founder",
     "number": "1.8"
    },
    {
     "id": "billing",
     "label": "Billing address, if it is another one",
     "help": "",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "We send the invoice there.",
     "who": "Finance",
     "number": "1.9"
    },
    {
     "id": "owner_name",
     "label": "First Owner in OneGRC: full name",
     "help": "Ask each person before you name them on this page.",
     "type": "text",
     "required": false,
     "show": null,
     "use": "This person gets the first invitation and invites everybody else.",
     "who": "Founder",
     "number": "1.10"
    },
    {
     "id": "owner_email",
     "label": "First Owner in OneGRC: work e-mail",
     "help": "",
     "type": "email",
     "required": false,
     "show": null,
     "use": "We send the first invitation to this address.",
     "who": "Founder",
     "number": "1.11"
    },
    {
     "id": "sponsor_name",
     "label": "Who decides for the business: full name",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We send the offer and the agreement to this person.",
     "who": "Founder",
     "number": "1.12"
    },
    {
     "id": "sponsor_email",
     "label": "Who decides for the business: work e-mail",
     "help": "",
     "type": "email",
     "required": false,
     "show": null,
     "use": "We send the offer and the agreement to this address.",
     "who": "Founder",
     "number": "1.13"
    },
    {
     "id": "it_name",
     "label": "Contact for IT: full name",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We plan the setup with this person.",
     "who": "Founder",
     "number": "1.14"
    },
    {
     "id": "it_email",
     "label": "Contact for IT: work e-mail",
     "help": "",
     "type": "email",
     "required": false,
     "show": null,
     "use": "We plan the setup with this person.",
     "who": "Founder",
     "number": "1.15"
    },
    {
     "id": "security_name",
     "label": "Contact for security or compliance: full name",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We choose the frameworks and the first checks with this person.",
     "who": "Founder",
     "number": "1.16"
    },
    {
     "id": "security_email",
     "label": "Contact for security or compliance: work e-mail",
     "help": "",
     "type": "email",
     "required": false,
     "show": null,
     "use": "We choose the frameworks and the first checks with this person.",
     "who": "Founder",
     "number": "1.17"
    }
   ],
   "number": "1"
  },
  {
   "id": "deployment",
   "title": "Where OneGRC and your systems run",
   "who": "IT lead",
   "intro": "OneGRC is the same product on our service and on your own server. On our service, a small program called the Collector reads your own network from inside and sends the results to us over HTTPS.",
   "questions": [
    {
     "id": "deployment",
     "label": "Where should OneGRC run?",
     "help": "",
     "type": "one",
     "required": true,
     "show": null,
     "use": "The setup and its price depend on it.",
     "who": "IT lead with the founder",
     "options": [
      {
       "value": "hosted",
       "label": "On OneGRC's hosted service"
      },
      {
       "value": "installed",
       "label": "On our own server"
      },
      {
       "value": "unsure",
       "label": "Not decided yet"
      }
     ],
     "number": "2.1"
    },
    {
     "id": "hosting",
     "label": "Where do your systems run?",
     "help": "",
     "type": "one",
     "required": true,
     "show": null,
     "use": "We leave out the questions that do not concern you.",
     "who": "IT lead",
     "options": [
      {
       "value": "cloud",
       "label": "In the cloud only"
      },
      {
       "value": "own",
       "label": "In our own data centre or offices only"
      },
      {
       "value": "both",
       "label": "Both"
      }
     ],
     "number": "2.2"
    },
    {
     "id": "residency",
     "label": "Must your data stay in one country or region?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "It decides whether our hosted service is possible for you.",
     "who": "Legal",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "2.3"
    },
    {
     "id": "residency_where",
     "label": "Which country or region, and which rule or contract says so?",
     "help": "",
     "type": "longtext",
     "required": false,
     "show": {
      "any": [
       {
        "q": "residency",
        "has": [
         "yes"
        ]
       }
      ]
     },
     "use": "We check it before we suggest a setup.",
     "who": "Legal",
     "number": "2.4"
    },
    {
     "id": "retention",
     "label": "How long must you keep security records?",
     "help": "Name the longest period that a law, a contract or your own policy asks for.",
     "type": "one",
     "required": false,
     "show": null,
     "use": "We set the periods for old data with you and plan the disk space.",
     "who": "Security or compliance lead",
     "options": [
      {
       "value": "90d",
       "label": "90 days"
      },
      {
       "value": "180d",
       "label": "180 days"
      },
      {
       "value": "1y",
       "label": "1 year"
      },
      {
       "value": "3y",
       "label": "3 years"
      },
      {
       "value": "7y",
       "label": "7 years or more"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "2.5"
    },
    {
     "id": "server_os",
     "label": "Which system will the server have?",
     "help": "",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "We have tested the installation on Ubuntu 24.04 and Rocky Linux 9.",
     "who": "IT lead",
     "options": [
      {
       "value": "ubuntu2404",
       "label": "Ubuntu 24.04"
      },
      {
       "value": "rocky9",
       "label": "Rocky Linux 9"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "unsure",
       "label": "Not decided yet"
      }
     ],
     "number": "2.6"
    },
    {
     "id": "server_size",
     "label": "Which size can the server have?",
     "help": "The server also needs 40 GB of free disk for OneGRC and 74 GB for Docker.",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "Scans need the larger size.",
     "who": "IT lead",
     "options": [
      {
       "value": "rec",
       "label": "4 processors and 16 GB of memory, or more (recommended)"
      },
      {
       "value": "min",
       "label": "2 processors and 8 GB of memory (the least it installs on)"
      },
      {
       "value": "unsure",
       "label": "Not decided yet"
      }
     ],
     "number": "2.7"
    },
    {
     "id": "server_docker",
     "label": "Can Docker Engine run on that server?",
     "help": "Docker Engine 24 or later, as a system service. Podman and rootless Docker do not work.",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "OneGRC cannot be installed without it.",
     "who": "IT lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "2.8"
    },
    {
     "id": "smtp",
     "label": "Do you have a mail server that OneGRC may send through?",
     "help": "Do not write its password here. You enter it on your own server.",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "Invitations and alerts go out by mail.",
     "who": "IT lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "2.9"
    },
    {
     "id": "proxy",
     "label": "How do your servers reach the internet?",
     "help": "",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       },
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "Updates, scans and the Collector need a way out over HTTPS.",
     "who": "IT or network lead",
     "options": [
      {
       "value": "direct",
       "label": "Directly over HTTPS"
      },
      {
       "value": "proxy",
       "label": "Through a proxy"
      },
      {
       "value": "inspect",
       "label": "Through a proxy or firewall that opens HTTPS traffic"
      },
      {
       "value": "none",
       "label": "Not at all"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "2.10"
    },
    {
     "id": "onegrc_name",
     "label": "Under which name should your people open OneGRC?",
     "help": "If we host OneGRC for you: a name under onegrc.in. The certificate is included and we renew it. A name under your own domain is planned there and not available yet. If OneGRC runs on your own server: a name under your own domain, for example onegrc.example.com.",
     "type": "one",
     "required": false,
     "show": null,
     "use": "Your people type this name, and the links in our mails lead to it.",
     "who": "IT lead",
     "options": [
      {
       "value": "onegrc",
       "label": "A name under onegrc.in"
      },
      {
       "value": "own",
       "label": "A name under our own domain"
      },
      {
       "value": "unsure",
       "label": "Not sure, please advise us"
      }
     ],
     "number": "2.11"
    },
    {
     "id": "onegrc_name_wish",
     "label": "Which name would you like?",
     "help": "A wish is enough. We confirm the name with you before the start.",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "onegrc_name",
        "has": [
         "onegrc",
         "own"
        ]
       }
      ]
     },
     "use": "We plan the address with you.",
     "who": "IT lead",
     "number": "2.12"
    },
    {
     "id": "onegrc_cert",
     "label": "Which certificate will you use for it?",
     "help": "We recommend a certificate for this one name, not a wildcard. The name must stand among its alternative names (SAN). Have the certificate with its full chain, the key and the authority's root certificate ready as PEM files on your server, and send us none of them. OneGRC on your own server does not renew the certificate by itself, so note its last day. If people reach the server only from inside, your company's own authority is often the simplest.",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "onegrc_name",
        "has": [
         "own"
        ]
       },
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "Browsers warn your people if they do not trust the certificate.",
     "who": "IT lead",
     "options": [
      {
       "value": "public",
       "label": "One that we buy from a public authority"
      },
      {
       "value": "letsencrypt",
       "label": "Let's Encrypt"
      },
      {
       "value": "company",
       "label": "One from our company's own authority"
      },
      {
       "value": "wildcard",
       "label": "A wildcard certificate that we have"
      },
      {
       "value": "unsure",
       "label": "None yet, please advise us"
      }
     ],
     "number": "2.13"
    },
    {
     "id": "dns_contact",
     "label": "Who can create a DNS record for this name?",
     "help": "A name, a team or a company.",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "onegrc_name",
        "has": [
         "own"
        ]
       },
       {
        "q": "deployment",
        "has": [
         "installed"
        ]
       }
      ]
     },
     "use": "The name works only after this record is there.",
     "who": "IT lead",
     "number": "2.14"
    }
   ],
   "number": "2"
  },
  {
   "id": "infrastructure",
   "title": "Cloud and data centre",
   "who": "IT or cloud lead",
   "intro": "Rough numbers are enough. If you do not know a number, say so: we treat it as not known, never as zero.",
   "questions": [
    {
     "id": "clouds",
     "label": "Which cloud providers do you use?",
     "help": "",
     "type": "many",
     "required": true,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "cloud",
         "both"
        ]
       }
      ]
     },
     "use": "Each provider is connected in its own way.",
     "who": "Cloud lead",
     "options": [
      {
       "value": "aws",
       "label": "Amazon Web Services"
      },
      {
       "value": "azure",
       "label": "Microsoft Azure"
      },
      {
       "value": "gcp",
       "label": "Google Cloud"
      },
      {
       "value": "oci",
       "label": "Oracle Cloud"
      },
      {
       "value": "do",
       "label": "DigitalOcean"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      }
     ],
     "number": "3.1"
    },
    {
     "id": "aws_accounts",
     "label": "Number of AWS accounts",
     "help": "",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "clouds",
        "has": [
         "aws"
        ]
       }
      ]
     },
     "use": "Each account is a connection and a scan of its own.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.2"
    },
    {
     "id": "azure_subs",
     "label": "Number of Azure subscriptions",
     "help": "",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "clouds",
        "has": [
         "azure"
        ]
       }
      ]
     },
     "use": "Each subscription is a connection and a scan of its own.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.3"
    },
    {
     "id": "gcp_projects",
     "label": "Number of Google Cloud projects",
     "help": "",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "clouds",
        "has": [
         "gcp"
        ]
       }
      ]
     },
     "use": "Each project is a connection and a scan of its own.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.4"
    },
    {
     "id": "regions",
     "label": "Which cloud regions should OneGRC scan?",
     "help": "",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "cloud",
         "both"
        ]
       }
      ]
     },
     "use": "A scan of fewer regions ends sooner and says that it covers only those.",
     "who": "Cloud lead",
     "options": [
      {
       "value": "all",
       "label": "All that are switched on"
      },
      {
       "value": "some",
       "label": "Only some"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "3.5"
    },
    {
     "id": "regions_which",
     "label": "Which regions?",
     "help": "For example ap-south-1.",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "regions",
        "has": [
         "some"
        ]
       }
      ]
     },
     "use": "We set them in the connection.",
     "who": "Cloud lead",
     "number": "3.6"
    },
    {
     "id": "datastores",
     "label": "Which of these do you use in the cloud?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "cloud",
         "both"
        ]
       }
      ]
     },
     "use": "It tells us which results to look at first with you.",
     "who": "Cloud lead",
     "options": [
      {
       "value": "object",
       "label": "File and object storage, such as S3"
      },
      {
       "value": "sql",
       "label": "Managed databases"
      },
      {
       "value": "warehouse",
       "label": "Data warehouse, such as BigQuery"
      },
      {
       "value": "serverless",
       "label": "Serverless functions"
      }
     ],
     "number": "3.7"
    },
    {
     "id": "clusters",
     "label": "Number of Kubernetes clusters",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "Each cluster is a connection and a scan of its own.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.8"
    },
    {
     "id": "registries",
     "label": "Number of container registries",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "Each registry is a connection of its own.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.9"
    },
    {
     "id": "images",
     "label": "Number of container images that you run",
     "help": "Count the images in use, not every old version.",
     "type": "number",
     "required": false,
     "show": null,
     "use": "Each image is scanned by itself.",
     "who": "Cloud lead",
     "min": 0,
     "number": "3.10"
    },
    {
     "id": "sites",
     "label": "Number of data centres and offices with a network of their own",
     "help": "",
     "type": "number",
     "required": true,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "Each needs at least one Collector.",
     "who": "Network lead",
     "min": 1,
     "number": "3.11"
    },
    {
     "id": "sites_where",
     "label": "Where are they?",
     "help": "One on each line: city, country, and whether it is your own data centre, rented space or an office. Give no network addresses.",
     "type": "longtext",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "We plan the setup by place.",
     "who": "Network lead",
     "number": "3.12"
    },
    {
     "id": "networks",
     "label": "Number of separate networks at all these places together",
     "help": "Networks are separate if no single computer can reach both.",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "A Collector reads only what it can reach.",
     "who": "Network lead",
     "min": 1,
     "number": "3.13"
    },
    {
     "id": "addresses",
     "label": "Number of internal addresses to search, all places together",
     "help": "A /24 network has 256 addresses. The number only, not the addresses.",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "One Collector searches at most 1,024 addresses.",
     "who": "Network lead",
     "min": 0,
     "number": "3.14"
    },
    {
     "id": "netdevices",
     "label": "Number of firewalls, switches, routers and access points",
     "help": "",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "It tells us which size you need.",
     "who": "Network lead",
     "min": 0,
     "number": "3.15"
    },
    {
     "id": "netvendors",
     "label": "Who makes them?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "Each maker's devices are read in their own way.",
     "who": "Network lead",
     "options": [
      {
       "value": "fortinet",
       "label": "Fortinet"
      },
      {
       "value": "cisco",
       "label": "Cisco"
      },
      {
       "value": "aruba",
       "label": "HPE Aruba"
      },
      {
       "value": "paloalto",
       "label": "Palo Alto Networks"
      },
      {
       "value": "juniper",
       "label": "Juniper"
      },
      {
       "value": "sophos",
       "label": "Sophos"
      },
      {
       "value": "mikrotik",
       "label": "MikroTik"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      }
     ],
     "number": "3.16"
    },
    {
     "id": "netmodels",
     "label": "Which models, if you have a list?",
     "help": "One on each line, for example FortiGate 100F or Cisco Catalyst 9200.",
     "type": "longtext",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "It helps us to plan how OneGRC reads them.",
     "who": "Network lead",
     "number": "3.17"
    },
    {
     "id": "snmp",
     "label": "Can your network devices use SNMP version 3?",
     "help": "",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "Older versions send their password in clear text.",
     "who": "Network lead",
     "options": [
      {
       "value": "all",
       "label": "All of them"
      },
      {
       "value": "some",
       "label": "Some of them"
      },
      {
       "value": "none",
       "label": "None of them"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "3.18"
    },
    {
     "id": "collector_host",
     "label": "Can you give the Collector a Linux machine with Docker at each place?",
     "help": "A small virtual machine is enough. It must reach your devices, and OneGRC over HTTPS.",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "The Collector runs on it.",
     "who": "IT lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "3.19"
    },
    {
     "id": "virtualisation",
     "label": "Which virtualisation do you use?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "any": [
       {
        "q": "hosting",
        "has": [
         "own",
         "both"
        ]
       }
      ]
     },
     "use": "It tells us how to give you the machine for the Collector or the server.",
     "who": "IT lead",
     "options": [
      {
       "value": "vmware",
       "label": "VMware"
      },
      {
       "value": "hyperv",
       "label": "Microsoft Hyper-V"
      },
      {
       "value": "kvm",
       "label": "KVM or Proxmox"
      },
      {
       "value": "nutanix",
       "label": "Nutanix"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "None"
      }
     ],
     "number": "3.20"
    }
   ],
   "number": "3"
  },
  {
   "id": "computers",
   "title": "Computers and servers",
   "who": "IT lead",
   "intro": "Count each computer once, also when it runs in the cloud.",
   "questions": [
    {
     "id": "laptops_windows",
     "label": "Laptops and desktops with Windows",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "IT lead",
     "min": 0,
     "number": "4.1"
    },
    {
     "id": "laptops_mac",
     "label": "Laptops and desktops with macOS",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "IT lead",
     "min": 0,
     "number": "4.2"
    },
    {
     "id": "laptops_linux",
     "label": "Laptops and desktops with Linux",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "IT lead",
     "min": 0,
     "number": "4.3"
    },
    {
     "id": "servers_linux",
     "label": "Servers with Linux, physical and virtual together",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "IT lead",
     "min": 0,
     "number": "4.4"
    },
    {
     "id": "servers_windows",
     "label": "Servers with Windows, physical and virtual together",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "IT lead",
     "min": 0,
     "number": "4.5"
    },
    {
     "id": "device_models",
     "label": "Makers and models of your computers and servers, if you have a list",
     "help": "One on each line, for example Dell Latitude 5450, MacBook Air or Dell PowerEdge R660.",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "It helps us to recognise your devices in the first scan.",
     "who": "IT lead",
     "number": "4.6"
    },
    {
     "id": "other_devices",
     "label": "Which other devices are in your networks?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It helps us to plan the first look at your networks.",
     "who": "IT lead",
     "options": [
      {
       "value": "printers",
       "label": "Printers"
      },
      {
       "value": "mobile",
       "label": "Phones and tablets"
      },
      {
       "value": "deskphones",
       "label": "Desk phones"
      },
      {
       "value": "cameras",
       "label": "Cameras and door systems"
      },
      {
       "value": "storage",
       "label": "Network storage"
      },
      {
       "value": "machines",
       "label": "Machines and sensors"
      },
      {
       "value": "tills",
       "label": "Cash registers"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "None of these"
      }
     ],
     "number": "4.7"
    },
    {
     "id": "tools",
     "label": "Which of these do you already use?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "We do not want to set up twice what you have.",
     "who": "IT or security lead",
     "options": [
      {
       "value": "mdm",
       "label": "Device management, such as Intune or Jamf"
      },
      {
       "value": "edr",
       "label": "Antivirus or endpoint protection"
      },
      {
       "value": "siem",
       "label": "Log collection or SIEM"
      },
      {
       "value": "vuln",
       "label": "Vulnerability scanner"
      },
      {
       "value": "none",
       "label": "None of these"
      }
     ],
     "number": "4.8"
    },
    {
     "id": "tools_names",
     "label": "What are they called?",
     "help": "",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "tools",
        "has": [
         "mdm",
         "edr",
         "siem",
         "vuln"
        ]
       }
      ]
     },
     "use": "We tell you what OneGRC does beside them.",
     "who": "IT or security lead",
     "number": "4.9"
    }
   ],
   "number": "4"
  },
  {
   "id": "code",
   "title": "Code and what is on the internet",
   "who": "Engineering lead",
   "intro": "",
   "questions": [
    {
     "id": "source_control",
     "label": "Where is your source code?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It decides whether OneGRC can read your repositories.",
     "who": "Engineering lead",
     "options": [
      {
       "value": "github",
       "label": "GitHub"
      },
      {
       "value": "github_server",
       "label": "GitHub Enterprise Server"
      },
      {
       "value": "gitlab",
       "label": "GitLab"
      },
      {
       "value": "bitbucket",
       "label": "Bitbucket"
      },
      {
       "value": "azuredevops",
       "label": "Azure DevOps"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "We have no source code"
      }
     ],
     "number": "5.1"
    },
    {
     "id": "repos",
     "label": "Number of repositories in use",
     "help": "",
     "type": "number",
     "required": false,
     "show": {
      "any": [
       {
        "q": "source_control",
        "has": [
         "github",
         "github_server",
         "gitlab",
         "bitbucket",
         "azuredevops",
         "other"
        ]
       }
      ]
     },
     "use": "It tells us which size you need.",
     "who": "Engineering lead",
     "min": 0,
     "number": "5.2"
    },
    {
     "id": "languages",
     "label": "Main programming languages",
     "help": "",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "source_control",
        "has": [
         "github",
         "github_server",
         "gitlab",
         "bitbucket",
         "azuredevops",
         "other"
        ]
       }
      ]
     },
     "use": "The code checks differ by language.",
     "who": "Engineering lead",
     "number": "5.3"
    },
    {
     "id": "domains",
     "label": "Internet domains that you own",
     "help": "One on each line, for example example.com. We scan nothing because of this form.",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "OneGRC can look at them from outside, after you have proved that they are yours.",
     "who": "IT lead",
     "number": "5.4"
    },
    {
     "id": "registrar",
     "label": "Where did you buy your domains?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It helps us to plan who does what at the start.",
     "who": "IT lead",
     "options": [
      {
       "value": "route53",
       "label": "Amazon Route 53"
      },
      {
       "value": "bigrock",
       "label": "BigRock"
      },
      {
       "value": "cloudflare",
       "label": "Cloudflare"
      },
      {
       "value": "godaddy",
       "label": "GoDaddy"
      },
      {
       "value": "hostinger",
       "label": "Hostinger"
      },
      {
       "value": "namecheap",
       "label": "Namecheap"
      },
      {
       "value": "squarespace",
       "label": "Squarespace"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.5"
    },
    {
     "id": "dns_host",
     "label": "Who runs the DNS of your domains?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "You prove with a DNS record that a domain is yours.",
     "who": "IT lead",
     "options": [
      {
       "value": "same",
       "label": "The same company"
      },
      {
       "value": "akamai",
       "label": "Akamai"
      },
      {
       "value": "route53",
       "label": "Amazon Route 53"
      },
      {
       "value": "azure",
       "label": "Azure DNS"
      },
      {
       "value": "bigrock",
       "label": "BigRock"
      },
      {
       "value": "cloudflare",
       "label": "Cloudflare"
      },
      {
       "value": "godaddy",
       "label": "GoDaddy"
      },
      {
       "value": "gcp",
       "label": "Google Cloud DNS"
      },
      {
       "value": "hostinger",
       "label": "Hostinger"
      },
      {
       "value": "namecheap",
       "label": "Namecheap"
      },
      {
       "value": "own",
       "label": "Our own servers"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.6"
    },
    {
     "id": "web_hosting",
     "label": "Where do your websites run?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It helps us to plan the scans from outside.",
     "who": "IT lead",
     "options": [
      {
       "value": "aws",
       "label": "Amazon Web Services"
      },
      {
       "value": "bigrock",
       "label": "BigRock"
      },
      {
       "value": "godaddy",
       "label": "GoDaddy"
      },
      {
       "value": "gcp",
       "label": "Google Cloud"
      },
      {
       "value": "hostinger",
       "label": "Hostinger"
      },
      {
       "value": "azure",
       "label": "Microsoft Azure"
      },
      {
       "value": "namecheap",
       "label": "Namecheap"
      },
      {
       "value": "own",
       "label": "Our own servers"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "We have no website"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.7"
    },
    {
     "id": "cert_source",
     "label": "Where do your certificates come from?",
     "help": "The certificates of your websites and services. Send us no key file, no password and no login of a provider: we never ask for them.",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It helps us to plan.",
     "who": "IT lead",
     "options": [
      {
       "value": "digicert",
       "label": "DigiCert"
      },
      {
       "value": "globalsign",
       "label": "GlobalSign"
      },
      {
       "value": "godaddy",
       "label": "GoDaddy"
      },
      {
       "value": "letsencrypt",
       "label": "Let's Encrypt"
      },
      {
       "value": "namecheap",
       "label": "Namecheap"
      },
      {
       "value": "sectigo",
       "label": "Sectigo"
      },
      {
       "value": "cloud",
       "label": "Our cloud provider"
      },
      {
       "value": "company",
       "label": "Our own authority"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.8"
    },
    {
     "id": "cert_renewal",
     "label": "How are they renewed?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "A renewal by hand is easily forgotten. It helps us to plan.",
     "who": "IT lead",
     "options": [
      {
       "value": "auto",
       "label": "By themselves"
      },
      {
       "value": "hand",
       "label": "By hand"
      },
      {
       "value": "both",
       "label": "Both"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.9"
    },
    {
     "id": "front",
     "label": "Does something stand in front of your websites?",
     "help": "For example a content delivery network or a web application firewall.",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It can block a scan, so we plan for it.",
     "who": "IT or network lead",
     "options": [
      {
       "value": "akamai",
       "label": "Akamai"
      },
      {
       "value": "aws",
       "label": "AWS CloudFront or WAF"
      },
      {
       "value": "azure",
       "label": "Azure Front Door"
      },
      {
       "value": "cloudflare",
       "label": "Cloudflare"
      },
      {
       "value": "gcp",
       "label": "Google Cloud Armor"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "Nothing"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.10"
    },
    {
     "id": "mail_provider",
     "label": "Who runs your company mail?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "It helps us to plan.",
     "who": "IT lead",
     "options": [
      {
       "value": "godaddy",
       "label": "GoDaddy"
      },
      {
       "value": "google",
       "label": "Google Workspace"
      },
      {
       "value": "m365",
       "label": "Microsoft 365"
      },
      {
       "value": "zoho",
       "label": "Zoho"
      },
      {
       "value": "own",
       "label": "Our own server"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "5.11"
    },
    {
     "id": "webapps",
     "label": "Number of websites and web services that customers use",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "Engineering lead",
     "min": 0,
     "number": "5.12"
    },
    {
     "id": "publicips",
     "label": "Number of public IP addresses",
     "help": "The number only, not the addresses.",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "Network lead",
     "min": 0,
     "number": "5.13"
    }
   ],
   "number": "5"
  },
  {
   "id": "identity",
   "title": "Sign-in and staff records",
   "who": "IT lead",
   "intro": "",
   "questions": [
    {
     "id": "directory",
     "label": "Where are your user accounts kept?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It decides whether OneGRC can read your accounts and groups.",
     "who": "IT lead",
     "options": [
      {
       "value": "m365",
       "label": "Microsoft 365 (Entra ID)"
      },
      {
       "value": "google",
       "label": "Google Workspace"
      },
      {
       "value": "ad",
       "label": "Active Directory on our own servers"
      },
      {
       "value": "okta",
       "label": "Okta"
      },
      {
       "value": "jumpcloud",
       "label": "JumpCloud"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      },
      {
       "value": "none",
       "label": "No central directory"
      }
     ],
     "number": "6.1"
    },
    {
     "id": "entra",
     "label": "Which Entra ID licence do you have?",
     "help": "",
     "type": "one",
     "required": false,
     "show": {
      "any": [
       {
        "q": "directory",
        "has": [
         "m365"
        ]
       }
      ]
     },
     "use": "Without P1 or P2, Microsoft does not give out sign-in times and the second-step report.",
     "who": "IT lead",
     "options": [
      {
       "value": "free",
       "label": "Free"
      },
      {
       "value": "p1",
       "label": "P1"
      },
      {
       "value": "p2",
       "label": "P2"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "6.2"
    },
    {
     "id": "sso",
     "label": "How would your people like to sign in to OneGRC?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "Company sign-in has to be set up on both sides.",
     "who": "IT lead",
     "options": [
      {
       "value": "password",
       "label": "Password and an authenticator app"
      },
      {
       "value": "saml",
       "label": "Company sign-in with SAML 2.0"
      },
      {
       "value": "oidc",
       "label": "Company sign-in with OpenID Connect"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "6.3"
    },
    {
     "id": "hr",
     "label": "Which HR system do you use?",
     "help": "For example Keka, Darwinbox, BambooHR, Workday or Zoho People.",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We plan which HR systems OneGRC should read. It reads none today.",
     "who": "HR or IT lead",
     "number": "6.4"
    }
   ],
   "number": "6"
  },
  {
   "id": "vendors",
   "title": "Services and suppliers",
   "who": "IT or operations lead",
   "intro": "",
   "questions": [
    {
     "id": "vendors",
     "label": "Your most important suppliers and online services",
     "help": "One on each line: the services that would stop your work or hold customer data. For example Jira, Slack, SAP, Tally, Zendesk, Salesforce, your payment gateway or your backup provider.",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "We can prepare your list of vendors with these names.",
     "who": "Operations lead",
     "number": "7.1"
    },
    {
     "id": "vendor_count",
     "label": "How many suppliers do you have to assess?",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "It tells us which size you need.",
     "who": "Compliance lead",
     "min": 0,
     "number": "7.2"
    }
   ],
   "number": "7"
  },
  {
   "id": "people",
   "title": "People and seats",
   "who": "Founder or HR",
   "intro": "Seats are the people who sign in to OneGRC. Somebody who should confirm in OneGRC that they have read a policy needs a seat too, and Read only is enough for that.",
   "questions": [
    {
     "id": "headcount",
     "label": "People who work for you, employees and contractors together",
     "help": "",
     "type": "number",
     "required": true,
     "show": null,
     "use": "It is the size of your register of people.",
     "who": "HR",
     "min": 1,
     "number": "8.1"
    },
    {
     "id": "units",
     "label": "Business units or companies to be kept apart in OneGRC",
     "help": "Write 1 if everybody may work in one place.",
     "type": "number",
     "required": false,
     "show": null,
     "use": "Each gets a workspace of its own.",
     "who": "Founder",
     "min": 1,
     "number": "8.2"
    },
    {
     "id": "seats_owner",
     "label": "Seats: Owner",
     "help": "Two are sensible, so that one can be away.",
     "type": "number",
     "required": false,
     "show": null,
     "use": "An Owner invites people, connects sources and decides about risks.",
     "who": "Founder or security lead",
     "min": 1,
     "number": "8.3"
    },
    {
     "id": "seats_contributor",
     "label": "Seats: Contributor",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "A Contributor works with findings, controls, evidence and documents.",
     "who": "Security lead",
     "min": 0,
     "number": "8.4"
    },
    {
     "id": "seats_read",
     "label": "Seats: Read only",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "For people who look, such as management or an internal auditor, and for staff who confirm policies.",
     "who": "Security lead",
     "min": 0,
     "number": "8.5"
    },
    {
     "id": "seats_auditor",
     "label": "Independent auditors who will need access",
     "help": "",
     "type": "number",
     "required": false,
     "show": null,
     "use": "An independent auditor sees one audit only, for as long as you allow.",
     "who": "Compliance lead",
     "min": 0,
     "number": "8.6"
    }
   ],
   "number": "8"
  },
  {
   "id": "frameworks",
   "title": "Rules and audits",
   "who": "Security or compliance lead",
   "intro": "OneGRC shows where you stand against a framework. It does not certify you: an independent auditor does that.",
   "questions": [
    {
     "id": "frameworks",
     "label": "Which frameworks do you want to work with?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "We set these up for you at the start.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "iso27001",
       "label": "ISO/IEC 27001:2022"
      },
      {
       "value": "iso27701",
       "label": "ISO/IEC 27701:2025"
      },
      {
       "value": "soc2",
       "label": "SOC 2"
      },
      {
       "value": "pci",
       "label": "PCI DSS 4.0.1"
      },
      {
       "value": "gdpr",
       "label": "GDPR"
      },
      {
       "value": "hipaa",
       "label": "HIPAA Security Rule"
      },
      {
       "value": "sox",
       "label": "Sarbanes-Oxley Act (SOX)"
      },
      {
       "value": "csf",
       "label": "NIST CSF 2.0"
      },
      {
       "value": "n80053",
       "label": "NIST SP 800-53, revision 5"
      },
      {
       "value": "n800171",
       "label": "NIST SP 800-171, revision 3"
      },
      {
       "value": "cis",
       "label": "CIS Controls v8"
      },
      {
       "value": "unsure",
       "label": "Not sure, please advise us"
      }
     ],
     "number": "9.1"
    },
    {
     "id": "frameworks_in",
     "label": "Which Indian rules apply to you?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "any": [
       {
        "q": "countries",
        "has": [
         "in"
        ]
       }
      ]
     },
     "use": "We set these up for you at the start.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "certin",
       "label": "CERT-In directions of 2022"
      },
      {
       "value": "dpdp",
       "label": "Digital Personal Data Protection Act, 2023"
      },
      {
       "value": "unsure",
       "label": "Not sure, please advise us"
      }
     ],
     "number": "9.2"
    },
    {
     "id": "frameworks_fin",
     "label": "Which regulator's rules apply to you?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "all": [
       {
        "q": "countries",
        "has": [
         "in"
        ]
       },
       {
        "q": "industry",
        "has": [
         "bank",
         "nbfc",
         "fintech",
         "capital",
         "insurance"
        ]
       }
      ]
     },
     "use": "The rules of the RBI differ by the kind and the size of a company.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "rbi_bank",
       "label": "RBI directions of 2026: commercial bank"
      },
      {
       "value": "rbi_nbfc_top",
       "label": "RBI directions of 2026: NBFC, middle, upper or top layer"
      },
      {
       "value": "rbi_nbfc_large",
       "label": "RBI directions of 2026: NBFC, base layer, 500 crore rupees and above"
      },
      {
       "value": "rbi_nbfc_small",
       "label": "RBI directions of 2026: NBFC, base layer, below 500 crore rupees, or a core investment company"
      },
      {
       "value": "sebi",
       "label": "SEBI Cybersecurity and Cyber Resilience Framework"
      },
      {
       "value": "irdai",
       "label": "IRDAI Information and Cyber Security Guidelines"
      },
      {
       "value": "unsure",
       "label": "Not sure, please advise us"
      }
     ],
     "number": "9.3"
    },
    {
     "id": "frameworks_eu",
     "label": "Which European rules apply to you, beside the GDPR?",
     "help": "",
     "type": "many",
     "required": false,
     "show": {
      "any": [
       {
        "q": "countries",
        "has": [
         "eu"
        ]
       }
      ]
     },
     "use": "We set these up for you at the start.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "nis2",
       "label": "NIS 2 Directive"
      },
      {
       "value": "dora",
       "label": "Digital Operational Resilience Act (DORA)"
      },
      {
       "value": "unsure",
       "label": "Not sure, please advise us"
      }
     ],
     "number": "9.4"
    },
    {
     "id": "frameworks_other",
     "label": "Any other framework or customer requirement?",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We tell you whether OneGRC has it.",
     "who": "Compliance lead",
     "number": "9.5"
    },
    {
     "id": "held",
     "label": "Certificates and audit reports that you hold",
     "help": "One on each line, with the date until which it is valid.",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "You do not have to start again with what is done.",
     "who": "Compliance lead",
     "number": "9.6"
    },
    {
     "id": "fiscal_year",
     "label": "Which financial year do you follow?",
     "help": "",
     "type": "one",
     "required": true,
     "show": null,
     "use": "We plan your frameworks, reviews and audits by this cycle.",
     "who": "Finance lead",
     "options": [
      {
       "value": "apr",
       "label": "April to March"
      },
      {
       "value": "jan",
       "label": "January to December"
      },
      {
       "value": "jul",
       "label": "July to June"
      },
      {
       "value": "oct",
       "label": "October to September"
      },
      {
       "value": "other",
       "label": "Other months",
       "other": true
      }
     ],
     "number": "9.7"
    },
    {
     "id": "audit_cycle",
     "label": "Does your audit follow the financial year?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "An audit looks at a fixed period, and the evidence has to be from it.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "own",
       "label": "No, it has a period of its own"
      },
      {
       "value": "none",
       "label": "We have no audit yet"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.8"
    },
    {
     "id": "audit_from",
     "label": "First day of the audit period",
     "help": "",
     "type": "date",
     "required": false,
     "show": {
      "any": [
       {
        "q": "audit_cycle",
        "has": [
         "own"
        ]
       }
      ]
     },
     "use": "We collect the evidence for this period.",
     "who": "Compliance lead",
     "number": "9.9"
    },
    {
     "id": "audit_to",
     "label": "Last day of the audit period",
     "help": "",
     "type": "date",
     "required": false,
     "show": {
      "any": [
       {
        "q": "audit_cycle",
        "has": [
         "own"
        ]
       }
      ]
     },
     "use": "We collect the evidence for this period.",
     "who": "Compliance lead",
     "number": "9.10"
    },
    {
     "id": "audit_repeat",
     "label": "How often do outside auditors check you?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "We plan the work so that it is ready before each audit.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "yearly",
       "label": "Every year"
      },
      {
       "value": "halfyearly",
       "label": "Every half year"
      },
      {
       "value": "less",
       "label": "Less often"
      },
      {
       "value": "never",
       "label": "Never so far"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.11"
    },
    {
     "id": "auditor_firm",
     "label": "Which firm audits you, if it is decided?",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We plan with you what the auditors will need to see.",
     "who": "Compliance lead",
     "number": "9.12"
    },
    {
     "id": "audit_scope",
     "label": "Which products, offices or companies does the audit cover?",
     "help": "",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "OneGRC should look after these first.",
     "who": "Compliance lead",
     "number": "9.13"
    },
    {
     "id": "reviews",
     "label": "How often do you review access rights, risks and policies?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "We set the dates of your reviews by it.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "quarterly",
       "label": "Every quarter"
      },
      {
       "value": "halfyearly",
       "label": "Every half year"
      },
      {
       "value": "yearly",
       "label": "Every year"
      },
      {
       "value": "nofixed",
       "label": "No fixed time"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.14"
    },
    {
     "id": "sensitive",
     "label": "Which of these kinds of data do you hold?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "Some rules apply only to certain data.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "customers",
       "label": "Personal data of customers"
      },
      {
       "value": "staff",
       "label": "Personal data of staff"
      },
      {
       "value": "children",
       "label": "Data of children"
      },
      {
       "value": "health",
       "label": "Health data"
      },
      {
       "value": "cards",
       "label": "Payment card data"
      },
      {
       "value": "none",
       "label": "None of these"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.15"
    },
    {
     "id": "records_today",
     "label": "Where do you keep policies, risks and evidence today?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "It tells us how much work the start will be.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "grc",
       "label": "Another GRC tool"
      },
      {
       "value": "sheets",
       "label": "Spreadsheets"
      },
      {
       "value": "drive",
       "label": "A shared drive"
      },
      {
       "value": "paper",
       "label": "On paper"
      },
      {
       "value": "nothing",
       "label": "Nothing written yet"
      },
      {
       "value": "other",
       "label": "Other",
       "other": true
      }
     ],
     "number": "9.16"
    },
    {
     "id": "next_audit",
     "label": "Your next audit: which framework?",
     "help": "",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We begin with what has to be ready first.",
     "who": "Compliance lead",
     "number": "9.17"
    },
    {
     "id": "next_audit_date",
     "label": "Your next audit: when?",
     "help": "",
     "type": "date",
     "required": false,
     "show": null,
     "use": "We begin with what has to be ready first.",
     "who": "Compliance lead",
     "number": "9.18"
    },
    {
     "id": "reporting",
     "label": "Do you have to report incidents to an authority within a fixed time?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "OneGRC can show the time that is left.",
     "who": "Compliance lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.19"
    },
    {
     "id": "reporting_which",
     "label": "Which authority, and within how many hours?",
     "help": "For example CERT-In within 6 hours.",
     "type": "text",
     "required": false,
     "show": {
      "any": [
       {
        "q": "reporting",
        "has": [
         "yes"
        ]
       }
      ]
     },
     "use": "We set the deadline with you.",
     "who": "Compliance lead",
     "number": "9.20"
    },
    {
     "id": "ai",
     "label": "Do you run AI models or build them into your product?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "For our later planning only. It changes nothing in your setup today.",
     "who": "Engineering lead",
     "options": [
      {
       "value": "yes",
       "label": "Yes"
      },
      {
       "value": "no",
       "label": "No"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "9.21"
    }
   ],
   "number": "9"
  },
  {
   "id": "start",
   "title": "Start and contact",
   "who": "Founder",
   "intro": "",
   "questions": [
    {
     "id": "golive",
     "label": "When do you want to start?",
     "help": "",
     "type": "date",
     "required": false,
     "show": null,
     "use": "We plan your setup for this day.",
     "who": "Founder",
     "number": "10.1"
    },
    {
     "id": "frequency",
     "label": "How often should OneGRC scan?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "One organisation runs one scan at a time, so the number of scans matters.",
     "who": "Security lead",
     "options": [
      {
       "value": "daily",
       "label": "Every day"
      },
      {
       "value": "weekly",
       "label": "Every week"
      },
      {
       "value": "monthly",
       "label": "Every month"
      },
      {
       "value": "unsure",
       "label": "Please advise us"
      }
     ],
     "number": "10.2"
    },
    {
     "id": "no_scan",
     "label": "When must scans not run?",
     "help": "For example at the end of a month or on the days of a big sale.",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We plan the scans with you around these times.",
     "who": "IT lead",
     "number": "10.3"
    },
    {
     "id": "support",
     "label": "When do your people need our help?",
     "help": "",
     "type": "one",
     "required": false,
     "show": null,
     "use": "We talk about it with you. What we promise stands in the agreement.",
     "who": "Founder",
     "options": [
      {
       "value": "office",
       "label": "In office hours, Monday to Friday"
      },
      {
       "value": "extended",
       "label": "Also in the evening and at weekends"
      },
      {
       "value": "always",
       "label": "Day and night"
      }
     ],
     "number": "10.4"
    },
    {
     "id": "work_time",
     "label": "Your time zone and working hours",
     "help": "For example India, Monday to Friday, 9:30 to 18:30.",
     "type": "text",
     "required": false,
     "show": null,
     "use": "We plan scans and support around them.",
     "who": "Founder",
     "number": "10.5"
    },
    {
     "id": "before_signing",
     "label": "What does your company need before it can sign?",
     "help": "",
     "type": "many",
     "required": false,
     "show": null,
     "use": "These papers often take longer than the setup.",
     "who": "Founder, finance or legal",
     "options": [
      {
       "value": "nda",
       "label": "Non-disclosure agreement"
      },
      {
       "value": "dpa",
       "label": "Data processing agreement"
      },
      {
       "value": "questions",
       "label": "Our answers to your security questions"
      },
      {
       "value": "supplier",
       "label": "Registration as a supplier"
      },
      {
       "value": "po",
       "label": "Purchase order"
      },
      {
       "value": "none",
       "label": "Nothing special"
      },
      {
       "value": "unsure",
       "label": "Not sure"
      }
     ],
     "number": "10.6"
    },
    {
     "id": "other",
     "label": "Is there anything else we should know?",
     "help": "Please write no passwords, keys or tokens.",
     "type": "longtext",
     "required": false,
     "show": null,
     "use": "A person reads it.",
     "who": "Founder",
     "number": "10.7"
    },
    {
     "id": "news_releases",
     "label": "Send me news about OneGRC releases",
     "help": "For your own work e-mail only. You can stop it at any time.",
     "type": "consent",
     "required": false,
     "show": null,
     "use": "",
     "who": "The person who fills in this part",
     "number": "10.8"
    },
    {
     "id": "news_marketing",
     "label": "Send me offers and invitations from OneGRC",
     "help": "For your own work e-mail only. You can stop it at any time.",
     "type": "consent",
     "required": false,
     "show": null,
     "use": "",
     "who": "The person who fills in this part",
     "number": "10.9"
    }
   ],
   "number": "10"
  }
 ],
 "texts": {
  "skip_link": "Go to the questions",
  "start_button": "Start",
  "go_on": "Go on with my answers in this browser",
  "who_go": "Go to the questions",
  "who_now": "Answering now: {name}, {role}",
  "who_change": "Someone else answers",
  "why": "Why we ask: {use}",
  "answered_by": "Answered by {name}, {role}",
  "parts": "Parts of the questionnaire",
  "part_count": "{done} of {all}",
  "part_count_said": "{done} of {all} answered",
  "kept": "Your answers are kept in this browser.",
  "other_tab": "The answers were changed in another tab. Load this page again before you go on.",
  "clear_choice": "Take my choice back",
  "err_secret": "This looks like a password, a key or a token. We did not keep it. Please leave it out.",
  "err_pan": "This looks like the PAN of a person, or a GSTIN that contains one. We did not keep it. Please leave it out.",
  "err_fill": "Please fill this in.",
  "err_other": "Please say which.",
  "err_wrong": "These answers need a correction before you can download the files:",
  "open_left": "Some answers in this file were left out, because this page does not know them or may not keep them: {list}.",
  "open_big": "This file is too large. Choose a file that this page saved. Nothing on this page was changed.",
  "mail_text": "Text for your e-mail",
  "copy_failed": "The browser did not allow it. Select the text and copy it yourself.",
  "title": "OneGRC: questions before we start",
  "lead": "Your answers tell us which size and which setup you need.",
  "start_count": "The page has {all} questions. Only {least} must be answered, or up to {most}, depending on your answers. The rest may stay empty.",
  "start": [
   "There are ten parts. You can stop and go on later, and questions that do not concern you are left out as you answer. A missing number is a question that does not concern you.",
   "You do not have to know everything. Fill in what you know, save the file and send it to a colleague, who opens it here and goes on.",
   "Never write a password, a key or a token on this page. We do not need one for any question here.",
   "We also ask about systems that OneGRC cannot read today. If you name one, we tell you so."
  ],
  "local": "This page sends nothing. Your answers stay in this browser until you delete them, or until you save the file and send it yourself.",
  "shared_computer": "On a computer that others use, choose \"Delete my answers\" when you have finished.",
  "required": "required",
  "suggested": "Best answered by: {who}",
  "who_title": "Who is answering?",
  "who_help": "We note it beside each answer, so that we ask the right person if something is unclear.",
  "who_name": "Full name",
  "who_role": "Role",
  "who_email": "Work e-mail",
  "back": "Back",
  "next": "Next",
  "unknown": "Not known yet",
  "other_label": "Which?",
  "save": "Save and continue later",
  "save_help": "You get a file with all answers so far. Keep it, or send it to the colleague who goes on.",
  "saved": "File saved: {file}",
  "open": "Open a saved file",
  "open_help": "Did a colleague send you a file? Open it here and go on.",
  "open_replace": "This replaces the answers in this browser. Save them first if you need them. Open the file?",
  "open_done": "File opened. Last change: {when}, by {name}.",
  "open_bad": "This file could not be read. Choose a file that this page saved. Nothing on this page was changed.",
  "open_version": "This file comes from another version of the page. Answers to questions that no longer exist were left out: {list}.",
  "clear": "Delete my answers",
  "clear_ask": "Delete all answers in this browser? Files that you saved stay where they are.",
  "clear_done": "All answers in this browser are deleted.",
  "no_storage": "This browser does not keep answers. Save the file before you close the page.",
  "err_required": "Please answer this question.",
  "err_email": "Write an e-mail address, such as name@example.com.",
  "err_number": "Write a whole number, 0 or more.",
  "err_min": "Write {min} or more.",
  "err_date": "Write a date.",
  "review_title": "Look over your answers",
  "review_empty": "Not answered",
  "review_open": "Not answered yet, and we need it:",
  "review_change": "Change",
  "finish_title": "Send us two files",
  "finish_steps": [
   "Download both files.",
   "Write to support@onegrc.in and attach them. You can copy the text below.",
   "We read your answers and write to you with the size and setup that we suggest."
  ],
  "finish_missing": "You can send the files with open questions. We ask you about them later.",
  "download_csv": "Download the answers (CSV)",
  "download_text": "Download the answers to read (text)",
  "finish_note": "This page does not send the files. Your e-mail does. If your company has rules for confidential mail, follow them.",
  "mail_to": "support@onegrc.in",
  "mail_subject": "OneGRC questionnaire: {company}",
  "mail_body": "Hello OneGRC team,\n\nAttached are our answers to your questionnaire, as a CSV file and as a text file.\n\nCompany: {company}\nPlease reply to: {name}, {email}\n\nKind regards\n{name}",
  "copy": "Copy the text",
  "copied": "Copied",
  "open_mail": "Open my e-mail program",
  "text_intro": "Answers to the OneGRC questionnaire. Made on {when} in the browser of {name}.",
  "privacy_title": "What happens with your answers",
  "privacy": [
   "Your answers stay in this browser until you delete them, or save a file and send it yourself. The page sends nothing, sets no cookie and does not track you. GitHub, which hosts the page, records the address of each visitor's connection for its own security.",
   "OneGRC receives your answers when you e-mail them to us. We use them to work out size, setup and price, to prepare the agreement, to set up your OneGRC, and to talk to the people named in them. Release news and offers go only to a person who ticked the box for them.",
   "We keep them in our mailbox and in a private Google Drive folder.",
   "If you become a customer, we keep them for as long as the agreement runs and the law asks us to. If you do not, we erase them 12 months after our last contact.",
   "To see, correct or erase what we hold about you, or to take back a consent, write to support@onegrc.in. This holds for everybody who is named in the answers. If our answer does not satisfy you, you can complain to the data protection authority of your country, in India the Data Protection Board."
  ]
 }
};
