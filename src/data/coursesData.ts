export interface Quiz {
  q: string;
  options: string[];
  answer: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  xp: number;
  explanation: string;
  use_in_cyber: string;
  labs: string[];
  quiz: Quiz[];
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  xp_total: number;
  lessons: Lesson[];
  color: string;
  phase: string;
}

export const coursesData: Module[] = [
  // PHASE 1: FOUNDATION
  {
    id: 'computer-os-fundamentals',
    title: 'Computer & OS Fundamentals',
    description: 'Master operating systems, file systems, and core computing concepts',
    icon: 'Monitor',
    difficulty: 'Beginner',
    duration: '8 hours',
    xp_total: 1000,
    phase: 'Foundation',
    color: 'hsl(210, 100%, 56%)',
    lessons: [
      {
        id: '1.1',
        title: 'What is an Operating System',
        duration: '45 min',
        xp: 120,
        explanation: 'The operating system is the manager between hardware and software. It controls CPU time, memory, files, and processes. Without it, programs cannot talk to the machine.',
        use_in_cyber: 'Malware hides in OS processes. Rootkits modify kernels. Understanding OS behavior lets you detect compromise and escalate privileges during testing.',
        labs: [
          'List running processes (tasklist / ps aux)',
          'Kill a process',
          'Monitor CPU usage'
        ],
        quiz: [
          {
            q: 'What component schedules CPU time?',
            options: ['BIOS', 'Kernel', 'Browser', 'Compiler'],
            answer: 'Kernel'
          },
          {
            q: 'Which command shows processes in Linux?',
            options: ['ls', 'ps', 'chmod', 'grep'],
            answer: 'ps'
          }
        ]
      },
      {
        id: '1.2',
        title: 'Windows Architecture Basics',
        duration: '60 min',
        xp: 130,
        explanation: 'Windows uses services, registry, NTFS permissions, and background processes to manage the system.',
        use_in_cyber: 'Most enterprises use Windows. Attackers exploit weak services and registry persistence. Defenders analyze Event Logs.',
        labs: [
          'Inspect services.msc',
          'Explore registry paths',
          'Check file permissions'
        ],
        quiz: [
          {
            q: 'Where are configuration settings stored?',
            options: ['Kernel', 'Registry', 'Firewall', 'BIOS'],
            answer: 'Registry'
          }
        ]
      },
      {
        id: '1.3',
        title: 'Linux Internals',
        duration: '70 min',
        xp: 150,
        explanation: 'Linux is built around everything being a file. Processes, devices, and sockets appear as files.',
        use_in_cyber: 'Servers and cloud workloads run Linux. Pentesting tools live here. Privilege escalation requires deep Linux knowledge.',
        labs: [
          'Navigate /etc /var /proc',
          'Create users',
          'Change permissions'
        ],
        quiz: [
          {
            q: 'Which directory stores system configs?',
            options: ['/home', '/tmp', '/etc', '/usr'],
            answer: '/etc'
          }
        ]
      },
      {
        id: '1.4',
        title: 'File Systems & Permissions',
        duration: '55 min',
        xp: 150,
        explanation: 'Permissions control who can read, write, or execute files.',
        use_in_cyber: 'Misconfigured permissions lead to data leaks and privilege escalation.',
        labs: [
          'Use chmod and chown',
          'Break and fix permissions',
          'Create shared folder securely'
        ],
        quiz: [
          {
            q: '755 means owner has?',
            options: ['Read only', 'Read/Write/Execute', 'Execute only', 'No access'],
            answer: 'Read/Write/Execute'
          }
        ]
      },
      {
        id: '1.5',
        title: 'Processes & Memory',
        duration: '65 min',
        xp: 150,
        explanation: 'Processes use RAM and CPU. Memory includes stack, heap, and virtual memory.',
        use_in_cyber: 'Memory analysis reveals malware and injected code.',
        labs: [
          'Monitor memory usage',
          'Run stress test',
          'Capture memory dump'
        ],
        quiz: [
          {
            q: 'Which area grows dynamically for programs?',
            options: ['Stack', 'Heap', 'BIOS', 'Bootloader'],
            answer: 'Heap'
          }
        ]
      },
      {
        id: '1.6',
        title: 'System Logs & Monitoring',
        duration: '50 min',
        xp: 150,
        explanation: 'Logs record system events and errors.',
        use_in_cyber: 'Blue teams rely on logs to detect attacks.',
        labs: [
          'Read auth logs',
          'Search with grep',
          'Detect failed logins'
        ],
        quiz: [
          {
            q: 'Logs are mainly used for?',
            options: ['Gaming', 'Debugging & detection', 'Compilation', 'Backup'],
            answer: 'Debugging & detection'
          }
        ]
      },
      {
        id: '1.7',
        title: 'OS Hardening Basics',
        duration: '55 min',
        xp: 150,
        explanation: 'Reduce attack surface by patching, disabling services, and applying least privilege.',
        use_in_cyber: 'Prevention beats incident response.',
        labs: [
          'Disable unused services',
          'Enable firewall',
          'Apply updates'
        ],
        quiz: [
          {
            q: 'Which principle reduces permissions to minimum needed?',
            options: ['Open access', 'Least privilege', 'Default allow', 'Shared admin'],
            answer: 'Least privilege'
          }
        ]
      }
    ]
  },
  {
    id: 'networking-fundamentals',
    title: 'Networking Fundamentals',
    description: 'Understand TCP/IP, protocols, and network architecture',
    icon: 'Network',
    difficulty: 'Beginner',
    duration: '10 hours',
    xp_total: 1000,
    phase: 'Foundation',
    color: 'hsl(200, 100%, 50%)',
    lessons: [
      {
        id: '2.1',
        title: 'How the Internet Works',
        duration: '60 min',
        xp: 150,
        explanation: 'Data travels in packets through routers and switches.',
        use_in_cyber: 'All attacks travel over networks.',
        labs: [
          'Use ping',
          'Traceroute mapping'
        ],
        quiz: [
          {
            q: 'Small chunks of data are called?',
            options: ['Blocks', 'Packets', 'Frames', 'Segments'],
            answer: 'Packets'
          }
        ]
      },
      {
        id: '2.2',
        title: 'OSI Model Deep Dive',
        duration: '75 min',
        xp: 150,
        explanation: '7-layer communication model that structures networking.',
        use_in_cyber: 'Helps locate attack points.',
        labs: [
          'Map protocols to layers'
        ],
        quiz: [
          {
            q: 'Which layer handles encryption?',
            options: ['Physical', 'Transport', 'Presentation', 'Data Link'],
            answer: 'Presentation'
          }
        ]
      },
      {
        id: '2.3',
        title: 'TCP/IP Stack',
        duration: '70 min',
        xp: 140,
        explanation: 'TCP provides reliable delivery. UDP is fast but unreliable. Ports identify services.',
        use_in_cyber: 'Port scanning reveals services. TCP handshakes can be hijacked.',
        labs: [
          'Capture TCP handshake with Wireshark',
          'Scan ports with nmap'
        ],
        quiz: [
          {
            q: 'Which protocol is connection-oriented?',
            options: ['UDP', 'TCP', 'ICMP', 'ARP'],
            answer: 'TCP'
          }
        ]
      },
      {
        id: '2.4',
        title: 'IP Addressing & Subnetting',
        duration: '90 min',
        xp: 150,
        explanation: 'IP addresses identify devices. Subnetting divides networks.',
        use_in_cyber: 'Network segmentation limits lateral movement.',
        labs: [
          'Calculate subnet masks',
          'Design network topology'
        ],
        quiz: [
          {
            q: '/24 subnet has how many hosts?',
            options: ['128', '256', '254', '512'],
            answer: '254'
          }
        ]
      },
      {
        id: '2.5',
        title: 'DNS, DHCP, ARP',
        duration: '65 min',
        xp: 140,
        explanation: 'DNS resolves names to IPs. DHCP assigns IPs. ARP maps IPs to MAC addresses.',
        use_in_cyber: 'DNS tunneling exfiltrates data. ARP spoofing enables MITM attacks.',
        labs: [
          'Perform DNS lookup',
          'Capture ARP traffic'
        ],
        quiz: [
          {
            q: 'DNS translates what to what?',
            options: ['IP to MAC', 'Name to IP', 'Port to Service', 'MAC to IP'],
            answer: 'Name to IP'
          }
        ]
      },
      {
        id: '2.6',
        title: 'Common Protocols',
        duration: '55 min',
        xp: 120,
        explanation: 'HTTP, FTP, SSH, SMTP are application-layer protocols.',
        use_in_cyber: 'Each protocol has unique vulnerabilities.',
        labs: [
          'Connect via SSH',
          'Analyze HTTP headers'
        ],
        quiz: [
          {
            q: 'Which protocol is encrypted by default?',
            options: ['HTTP', 'FTP', 'SSH', 'Telnet'],
            answer: 'SSH'
          }
        ]
      },
      {
        id: '2.7',
        title: 'Packet Analysis',
        duration: '65 min',
        xp: 150,
        explanation: 'Wireshark captures and analyzes network traffic.',
        use_in_cyber: 'Detect malicious traffic and exfiltration.',
        labs: [
          'Capture packets with Wireshark',
          'Filter by protocol',
          'Identify suspicious traffic'
        ],
        quiz: [
          {
            q: 'Wireshark is used for?',
            options: ['Compiling code', 'Packet analysis', 'File encryption', 'Web hosting'],
            answer: 'Packet analysis'
          }
        ]
      }
    ]
  },
  {
    id: 'programming-security',
    title: 'Programming for Security',
    description: 'Learn Python, Bash, and scripting for automation',
    icon: 'Code',
    difficulty: 'Beginner',
    duration: '12 hours',
    xp_total: 1000,
    phase: 'Foundation',
    color: 'hsl(142, 76%, 45%)',
    lessons: [
      {
        id: '3.1',
        title: 'Python Basics for Security',
        duration: '90 min',
        xp: 150,
        explanation: 'Python automates scanning, parsing, and attacks.',
        use_in_cyber: 'Used in pentesting and SOC automation.',
        labs: [
          'Write port scanner',
          'Parse logs'
        ],
        quiz: [
          {
            q: 'Which Python library sends HTTP requests?',
            options: ['math', 'requests', 'socketd', 'random'],
            answer: 'requests'
          }
        ]
      },
      {
        id: '3.2',
        title: 'Bash Scripting',
        duration: '75 min',
        xp: 150,
        explanation: 'Shell scripting chains commands for automation.',
        use_in_cyber: 'Mass scanning and log processing.',
        labs: [
          'Automate nmap scans'
        ],
        quiz: [
          {
            q: 'Which symbol starts a bash script?',
            options: ['#', '!', '#!', '$'],
            answer: '#!'
          }
        ]
      },
      {
        id: '3.3',
        title: 'Working with Files & Regex',
        duration: '80 min',
        xp: 140,
        explanation: 'Regular expressions match patterns in text.',
        use_in_cyber: 'Extract IPs, emails, and IOCs from logs.',
        labs: [
          'Parse log files',
          'Extract email addresses with regex'
        ],
        quiz: [
          {
            q: 'Regex is used for?',
            options: ['Encryption', 'Pattern matching', 'Compilation', 'Routing'],
            answer: 'Pattern matching'
          }
        ]
      },
      {
        id: '3.4',
        title: 'Networking with Python',
        duration: '85 min',
        xp: 150,
        explanation: 'Python socket library enables network programming.',
        use_in_cyber: 'Build custom scanners and exploit tools.',
        labs: [
          'Create TCP client',
          'Build banner grabber'
        ],
        quiz: [
          {
            q: 'Which library handles network sockets in Python?',
            options: ['os', 'socket', 'sys', 'math'],
            answer: 'socket'
          }
        ]
      },
      {
        id: '3.5',
        title: 'Automation Scripts',
        duration: '70 min',
        xp: 140,
        explanation: 'Automate repetitive security tasks.',
        use_in_cyber: 'Scheduled scans and report generation.',
        labs: [
          'Automate vulnerability scans',
          'Generate reports'
        ],
        quiz: [
          {
            q: 'Automation helps with?',
            options: ['Manual testing only', 'Repetitive tasks', 'One-time scans', 'GUI design'],
            answer: 'Repetitive tasks'
          }
        ]
      },
      {
        id: '3.6',
        title: 'CLI Tool Building',
        duration: '75 min',
        xp: 130,
        explanation: 'Build command-line tools with argument parsing.',
        use_in_cyber: 'Create custom security utilities.',
        labs: [
          'Build CLI tool with argparse',
          'Add help documentation'
        ],
        quiz: [
          {
            q: 'Which Python module parses command-line arguments?',
            options: ['argparse', 'cmdline', 'parser', 'cli'],
            answer: 'argparse'
          }
        ]
      },
      {
        id: '3.7',
        title: 'Mini Security Scripts',
        duration: '85 min',
        xp: 140,
        explanation: 'Combine skills to build practical security tools.',
        use_in_cyber: 'Real-world pentesting and automation.',
        labs: [
          'Build port scanner',
          'Create password brute-forcer (demo only)',
          'Automate reconnaissance'
        ],
        quiz: [
          {
            q: 'Port scanning is used to?',
            options: ['Encrypt data', 'Find open services', 'Compile code', 'Design UI'],
            answer: 'Find open services'
          }
        ]
      }
    ]
  },

  // PHASE 2-6: Placeholder modules (to be expanded later)
  {
    id: 'security-principles',
    title: 'Information Security Principles',
    description: 'CIA Triad, security policies, and compliance frameworks',
    icon: 'Shield',
    difficulty: 'Beginner',
    duration: '6 hours',
    xp_total: 600,
    phase: 'Security Essentials',
    color: 'hsl(280, 100%, 65%)',
    lessons: [
      {
        id: '4.1',
        title: 'CIA Triad',
        duration: '50 min',
        xp: 120,
        explanation: 'Confidentiality, Integrity, and Availability are the three pillars of information security.',
        use_in_cyber: 'Every security control protects one or more of these principles.',
        labs: ['Identify CIA violations in scenarios'],
        quiz: [
          {
            q: 'Which principle ensures data is not modified?',
            options: ['Confidentiality', 'Integrity', 'Availability', 'Authentication'],
            answer: 'Integrity'
          }
        ]
      }
    ]
  },
  {
    id: 'cryptography',
    title: 'Cryptography Essentials',
    description: 'Encryption, hashing, PKI, and secure communications',
    icon: 'Lock',
    difficulty: 'Intermediate',
    duration: '8 hours',
    xp_total: 800,
    phase: 'Security Essentials',
    color: 'hsl(340, 100%, 60%)',
    lessons: []
  },
  {
    id: 'web-security',
    title: 'Web Application Security',
    description: 'OWASP Top 10, XSS, SQL Injection, and secure coding',
    icon: 'Globe',
    difficulty: 'Intermediate',
    duration: '12 hours',
    xp_total: 1200,
    phase: 'Technical Skills',
    color: 'hsl(45, 100%, 51%)',
    lessons: []
  },
  {
    id: 'network-security',
    title: 'Network Security',
    description: 'Firewalls, IDS/IPS, VPNs, and network defense',
    icon: 'Shield',
    difficulty: 'Intermediate',
    duration: '10 hours',
    xp_total: 1000,
    phase: 'Technical Skills',
    color: 'hsl(0, 84%, 60%)',
    lessons: []
  },
  {
    id: 'cloud-security',
    title: 'Cloud Security',
    description: 'AWS, Azure, GCP security, IAM, and cloud best practices',
    icon: 'Cloud',
    difficulty: 'Intermediate',
    duration: '10 hours',
    xp_total: 1000,
    phase: 'Technical Skills',
    color: 'hsl(190, 100%, 50%)',
    lessons: []
  },
  {
    id: 'penetration-testing',
    title: 'Penetration Testing',
    description: 'Ethical hacking, reconnaissance, exploitation, and reporting',
    icon: 'Target',
    difficulty: 'Advanced',
    duration: '15 hours',
    xp_total: 1500,
    phase: 'Offensive Security',
    color: 'hsl(350, 100%, 60%)',
    lessons: []
  },
  {
    id: 'incident-response',
    title: 'Incident Response & Forensics',
    description: 'Handle breaches, investigate incidents, and digital forensics',
    icon: 'AlertTriangle',
    difficulty: 'Advanced',
    duration: '12 hours',
    xp_total: 1200,
    phase: 'Defensive Security',
    color: 'hsl(30, 100%, 50%)',
    lessons: []
  },
  {
    id: 'siem-monitoring',
    title: 'SIEM & Security Monitoring',
    description: 'Splunk, ELK Stack, log analysis, and threat detection',
    icon: 'Eye',
    difficulty: 'Advanced',
    duration: '10 hours',
    xp_total: 1000,
    phase: 'Defensive Security',
    color: 'hsl(260, 100%, 60%)',
    lessons: []
  },
  {
    id: 'threat-intelligence',
    title: 'Threat Intelligence & Hunting',
    description: 'Threat analysis, IOCs, MITRE ATT&CK, and proactive defense',
    icon: 'Search',
    difficulty: 'Advanced',
    duration: '8 hours',
    xp_total: 800,
    phase: 'Advanced',
    color: 'hsl(320, 100%, 55%)',
    lessons: []
  },
  {
    id: 'grc',
    title: 'GRC (Governance, Risk & Compliance)',
    description: 'Risk management, compliance frameworks, and security policies',
    icon: 'FileText',
    difficulty: 'Intermediate',
    duration: '8 hours',
    xp_total: 800,
    phase: 'Advanced',
    color: 'hsl(160, 100%, 40%)',
    lessons: []
  }
];

export const labsData = [
  {
    id: 'lab-1',
    title: 'Network Reconnaissance Lab',
    description: 'Practice information gathering and network scanning techniques',
    difficulty: 'Beginner',
    duration: '45 min',
    category: 'Network Security',
    objectives: [
      'Perform passive reconnaissance',
      'Use Nmap for port scanning',
      'Identify services and versions',
      'Document findings'
    ]
  },
  {
    id: 'lab-2',
    title: 'SQL Injection Lab',
    description: 'Exploit SQL injection vulnerabilities in web applications',
    difficulty: 'Intermediate',
    duration: '60 min',
    category: 'Web Security',
    objectives: [
      'Identify SQL injection points',
      'Extract database information',
      'Bypass authentication',
      'Implement prevention techniques'
    ]
  },
  {
    id: 'lab-3',
    title: 'XSS Exploitation Lab',
    description: 'Find and exploit cross-site scripting vulnerabilities',
    difficulty: 'Intermediate',
    duration: '50 min',
    category: 'Web Security',
    objectives: [
      'Identify XSS vulnerabilities',
      'Craft malicious payloads',
      'Steal session cookies',
      'Implement XSS prevention'
    ]
  },
  {
    id: 'lab-4',
    title: 'Password Cracking Lab',
    description: 'Use various techniques to crack password hashes',
    difficulty: 'Beginner',
    duration: '40 min',
    category: 'Cryptography',
    objectives: [
      'Understand hash functions',
      'Use John the Ripper',
      'Perform dictionary attacks',
      'Learn password best practices'
    ]
  },
  {
    id: 'lab-5',
    title: 'Incident Response Simulation',
    description: 'Respond to a simulated security breach',
    difficulty: 'Advanced',
    duration: '90 min',
    category: 'Incident Response',
    objectives: [
      'Detect the breach',
      'Contain the threat',
      'Analyze logs and artifacts',
      'Write incident report'
    ]
  },
  {
    id: 'lab-6',
    title: 'Cloud Security Assessment',
    description: 'Audit AWS/Azure security configurations',
    difficulty: 'Intermediate',
    duration: '75 min',
    category: 'Cloud Security',
    objectives: [
      'Review IAM policies',
      'Check S3 bucket permissions',
      'Analyze security groups',
      'Implement hardening'
    ]
  }
];

export const resourcesData = [
  {
    id: 'res-1',
    title: 'OWASP Testing Guide',
    description: 'Comprehensive guide for web application security testing',
    type: 'Documentation',
    category: 'Web Security',
    url: 'https://owasp.org/www-project-web-security-testing-guide/'
  },
  {
    id: 'res-2',
    title: 'MITRE ATT&CK Framework',
    description: 'Knowledge base of adversary tactics and techniques',
    type: 'Documentation',
    category: 'Threat Intelligence',
    url: 'https://attack.mitre.org/'
  },
  {
    id: 'res-3',
    title: 'NIST Cybersecurity Framework',
    description: 'Framework for improving critical infrastructure cybersecurity',
    type: 'Documentation',
    category: 'GRC',
    url: 'https://www.nist.gov/cyberframework'
  },
  {
    id: 'res-4',
    title: 'Metasploit Unleashed',
    description: 'Free ethical hacking course using Metasploit',
    type: 'Course',
    category: 'Penetration Testing',
    url: 'https://www.offensive-security.com/metasploit-unleashed/'
  },
  {
    id: 'res-5',
    title: 'Cybersecurity Tools Cheat Sheet',
    description: 'Quick reference for essential security tools and commands',
    type: 'PDF',
    category: 'Reference',
    url: '#'
  },
  {
    id: 'res-6',
    title: 'Cloud Security Alliance',
    description: 'Best practices for cloud security',
    type: 'Documentation',
    category: 'Cloud Security',
    url: 'https://cloudsecurityalliance.org/'
  }
];
