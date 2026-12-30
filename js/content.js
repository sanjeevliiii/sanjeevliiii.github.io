// Everything that is likely to change lives here.
export const EMAIL = 'sanjeevli.cyber@gmail.com';
export const GMAIL = (subject = 'Internship 2027', body = 'Hi Sanjeev,\n\n') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const GH = 'https://github.com/sanjeevliiii/ctf-writeups/tree/main/';

// The two moving rows on the home page: [skill, the page that shows it]
export const SKILLS = [
  [['Prompt injection testing', 'hijack'], ['Splunk', 'night-shift'], ['Python', 'hijack'], ['Log analysis', 'night-shift'], ['Docker', 'night-shift'], ['MITRE ATT&amp;CK', 'night-shift']],
  [['Network security', 'contain'], ['Wireshark', 'certifications'], ['Linux', 'certifications'], ['Cisco Packet Tracer', 'contain'], ['Nmap', 'writing'], ['Burp Suite', 'certifications']],
];

// [image, title, issuer and date, short text ending in ..., more words, dark image?]
export const CERTS = {
  focus: [
    ['thm-ai', 'AI Security', 'TryHackMe, 21 December 2026, 19 hours', 'How AI systems get attacked, and how to protect them...', 'Prompt injection, jailbreaking, data and model poisoning, RAG security, AI supply chains and threat modelling, using the OWASP LLM Top 10 and MITRE ATLAS.', 1],
    ['thm-soc1', 'SOC Level 1', 'TryHackMe, 28 December 2026, 65 hours', 'The daily work of a security analyst...', 'Threat intelligence, network and endpoint monitoring, SIEM log analysis and incident response, with Wireshark, Snort and Splunk.', 1],
    ['thm-pentest', 'Jr Penetration Tester', 'TryHackMe, 24 December 2026, 95 hours', 'Finding weaknesses before an attacker does...', 'Reconnaissance, web attacks, Burp Suite, Nmap, Active Directory and privilege escalation, through hands-on challenges.', 1],
  ],
  core: [
    ['google-cyber', 'Google Cybersecurity', 'Google on Coursera, 16 March 2026', 'A professional certificate made of eight courses...', 'Security risks, networks, Linux and SQL, detection and response, and automating tasks with Python.'],
    ['fortinet', 'Fortinet Certified Fundamentals', 'Fortinet, valid to July 2028', 'Five badges on threats and security basics...', 'They cover the threat landscape and a technical introduction to cybersecurity, including NSE 1 and NSE 2.'],
    ['cisco', 'Networking Basics', 'Cisco, 21 December 2026', 'How networks carry data, and how to fix them...', 'TCP/IP and OSI models, IPv4 and IPv6, switching, routing, common protocols and troubleshooting tools, with practice in Packet Tracer.'],
    ['thm-pre', 'Pre Security', 'TryHackMe, 21 December 2026, 19 hours', 'The groundwork for everything else...', 'Networking, how the web works, and Linux and Windows fundamentals.', 1],
    ['nvidia', 'Introduction to Networking', 'NVIDIA, March 2026', 'Networking from the company behind AI hardware...', 'An introductory course from NVIDIA Academy.'],
    ['ite-trust', 'Introduction to Digital Trust', 'ITE, 15 November 2026', 'How trust is built and checked online...', 'Decentralised identifiers, public and private keys, passkeys and secure enclaves.'],
    ['google-ai', 'Google AI Essentials', 'Google on Coursera, 21 February 2025', 'Using AI tools well...', "Google's introductory course on working with AI tools."],
    ['google-pm', 'Foundations of Project Management', 'Google on Coursera, 28 March 2026', 'Planning work and seeing it through...', 'An introduction to how projects are planned and run.'],
  ],
  splunk: [
    ['Intro to Splunk', 'Finding answers in logs...', 'Running searches and turning the results into reports and dashboards.'],
    ['Using Fields', 'Searching by what matters...', 'Using fields to make searches precise, instead of matching plain text.'],
    ['Scheduling Reports and Alerts', 'Letting Splunk keep watch...', 'Running searches on a schedule and raising an alert when something matches.'],
    ['Visualizations', 'Making results easy to see...', 'Turning search results into charts, tables and maps.'],
    ['Working with Time', 'When did it happen, exactly...', 'Searching by time range and comparing one period with another.'],
    ['Statistical Processing', 'Counting and comparing events...', 'Using statistics commands to summarise large sets of events.'],
    ['Leveraging Lookups and Subsearches', 'Adding context to events...', 'Joining events with outside data, and feeding one search into another.'],
    ['Search Optimization', 'Faster, cleaner searches...', 'Writing searches that read less data and finish sooner.'],
  ].map(([t, s, m], i) => ['splunk-' + (i + 1), t, 'Splunk, 2026', s, m]),
};

// [result, title, details, text, certificate image, write-up page, is it words rather than a place?]
export const EVENTS = [
  ['1st', 'Cyber Security Brunei CTF', 'December 2026, solo', 'A short on-site competition of about 45 minutes, during our ITE learning trip to Brunei. The prize was a digital privacy kit.'],
  ['57th', 'HI Cyber Con CTF 2026', '30 October to 1 November 2026, with NxT_CTFS', 'Out of 1,119 teams, and 51st of 396 in the Agentic AI division. Together we solved 62 of 69 challenges and scored 3,780 points in three days.', 'hicybercon'],
  ['68th', 'SkillBit Flash CTF', '20 November 2026, solo', 'Out of 1,007 players, in the top 7%. Two hours, no time to overthink. One challenge was a service that its developer still could not stop from crashing. That crash was the way in.', 'skillbit', GH + 'skillbit-flash-ctf'],
  ['17th', 'TUCTF 2026', '5 December 2026, with NxT_Juniors', 'In the High School bracket, and 151st overall. One challenge had me talking to a 3D printer over a raw connection.', 'tuctf', GH + 'tuctf-2026'],
  ['Eight solved', 'HEXCORE CTF', '30 October and 6 November 2026, ITE College East', 'A two-day bootcamp with Hexcore Labs. You walk an agent around a map and hack the computers you find.', 'hexcore', GH + 'hexcore-ctf-2026', 1],
  ['Nine solved', 'NxT internal CTF', '13 November 2026', "Built by our team's founder, for our members. It ends with a boss challenge that runs through six stages.", 'nxt', GH + 'nxt-ctf-2026', 1],
  ['24 hours', 'Kaspersky{CTF} 2026', '30 August 2026, with NxT', 'A tough day-long contest against advanced puzzles, played as a team.', 'kaspersky', '', 1],
];

// [title, category, event, the problem, how I solved it, what it taught me, link]
const T = GH + 'tuctf-2026', S = GH + 'skillbit-flash-ctf', H = GH + 'hexcore-ctf-2026', N = GH + 'nxt-ctf-2026';
export const WRITING = [
  ['fsiiiul', 'Pwn', 'SkillBit Flash CTF', 'A tiny service writes your input straight into its own FILE object.', 'The program uses musl, which keeps function pointers inside that object. One leaked address gave me the location of system(), and an overwritten pointer turned a flush into a shell.', 'When a remote goes silent on connect, check whether it expects TLS.', S],
  ['Socket Malfunction', 'Forensics', 'SkillBit Flash CTF', 'A captured door-controller session where one side looked like noise.', 'WebSocket clients mask every frame, and the 4-byte key sits in the frame header. A short Python script unmasked the frames and showed the unlock message.', 'Masking is not encryption. If you can see the key, you can undo it.', S],
  ['I Am Inevitable', 'Boss', 'NxT internal CTF', 'One challenge with six stages, each hiding the way into the next.', 'It ran from Base64 and ROT13 to files hidden in a screenshot, then to birthdays posted on a social page that made up the final password.', 'Small public details add up to a password.', N],
  ["Bobby Tables' Revenge", 'Web', 'NxT internal CTF', 'Log in as admin without knowing the password.', "The login pasted my input into a SQL query, so admin'-- closed the name and commented out the password check.", 'This is where SQL injection first clicked for me.', N],
  ['Impasta Cipher', 'Crypto', 'HEXCORE CTF', 'Playfair, then Caesar, with a letter missing from the grid.', 'I wrote a Python script to try all 26 shifts with all 26 missing letters. Only one result was readable: yellow is sus.', 'With more than one unknown, let a script try everything.', H],
  ['Print Bait Ooh Ha Ha!', 'Misc', 'TUCTF 2026', 'An employee may be leaking secrets through a 3D printer.', 'A raw connection to the printer gave access to its G-code, the list of instructions it follows, which showed what was being printed.', 'Printers are small computers on your network. Lock them down.', T],
  ['Faulty Archive', 'Forensics', 'TUCTF 2026', 'An archive that had supposedly been wiped of sensitive data.', 'The approach was to list everything in it, hidden files and older versions included, and look for what was left behind.', "Deleting a file doesn't mean it is gone.", T],
  ['Git Never Forgets', 'OSINT', 'NxT internal CTF', 'A developer deleted an API key from a public repository.', 'I read every commit with git log --all -p, and the key was still there as a removed line.', 'Once a secret is pushed, treat it as burned and replace it.', N],
  ["Pics or It Didn't Happen", 'OSINT', 'NxT internal CTF', 'Find the country in an influencer photo.', "The original file still had GPS data. It pointed to Singapore, which is home.", 'Photos can carry their location.', N],
  ['You Shall Not Pass', 'Web', 'NxT internal CTF', 'A vault with its button switched off.', 'The block existed only in the browser. I removed the disabled attribute, clicked the button, and the server answered.', 'Never let the client enforce your security.', N],
  ["It's Over 9000", 'Web', 'NxT internal CTF', 'A game that keeps your save file in the browser.', 'The save, with the flag inside, was sitting in local storage.', 'Anything stored in the browser belongs to the user.', N],
  ['Ctrl+U Moment', 'Web', 'NxT internal CTF', 'A developer who believes nobody reads the source.', 'I read the source. The flag was in an HTML comment.', 'Comments are public too.', N],
  ['All I See Is *******', 'Crypto', 'NxT internal CTF', 'A leaked user record with an unsalted MD5 hash.', 'Common passwords are already in online lookup tables, so the answer came back at once.', 'Without a salt, a common password has no protection.', N],
  ['Pin Drop', 'OSINT', 'NxT internal CTF', 'A pair of coordinates, and the question of which landmark is there.', 'I looked them up on a map: the Eiffel Tower.', 'A simple warm-up, but the answer format matters.', N],
  ['Suspicious Protocol', 'Network', 'HEXCORE CTF', 'Find the machine running a protocol that looks out of place.', 'I scanned the network one address at a time with nmap, until port 5678 showed a service called flag.', 'Read the version column. It often says more than the port.', H],
  ['Playfair Puzzle', 'Crypto', 'HEXCORE CTF', 'Decrypt a message with the key AGENTHEX.', 'I built the 5x5 grid and worked through the pairs by hand. It reads: agent in training.', 'Write the grid out properly, and expect padding letters.', H],
  ['Fumbling Folders', 'Linux', 'HEXCORE CTF', 'Follow a list of commands and say where the agent ends up.', 'Only cd moves you, so I ignored everything else and traced the path.', 'Know which commands change state, and which only look.', H],
];
