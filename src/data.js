export const identity = {
 name:'Monish Kumar K', email:'monishkumar185@gmail.com', phone:'+91-9036200546',
 github:'https://github.com/MonishKumar-K-1', linkedin:'https://linkedin.com/in/monish-kumar-k-289633346'
}
export const skills = [
 ['Languages',['Python','JavaScript (ES6+)','Java','C']],
 ['Backend & APIs',['Node.js','Express.js','REST APIs','JSON','Postman']],
 ['Frontend',['React.js','HTML5','CSS3','Tailwind CSS']],
 ['Databases & Tools',['MongoDB','DBMS','Git','GitHub','VS Code','npm']],
 ['Security & Monitoring',['Log Analysis','Network Monitoring','Windows Security','Honeypots','Wireshark','Nmap','VAPT','Kali Linux']],
 ['Core CS',['Data Structures','Algorithms','Operating Systems','Computer Networks']]
]
export const experience = [
 {role:'Full Stack MERN Developer',org:'GLORA',date:'Mar 2026 – Present',type:'Work',points:['Built full-stack web applications using React.js, Node.js, Express.js, and MongoDB.','Wrote REST APIs and structured MongoDB schemas to handle application data and user workflows.','Styled responsive interfaces with Tailwind CSS and managed codebases with Git and GitHub.']},
 {role:'Cybersecurity Intern',org:'Ashtaksha Labs',date:'Apr 2026 – Jul 2026',type:'Work',points:['Worked on Windows security, network monitoring, vulnerability assessment, and honeypot deployment.','Analyzed system and network logs to detect unauthorized activity and assist with basic incident response using Wireshark and Nmap.']},
 {role:'Secretary',org:'Colossus Tech Club · Akshaya Institute of Technology',type:'Leadership',points:['Served as Secretary for the college tech club, coordinating technical activities, events, and student developer engagement.','Participated in several hackathons, building and presenting rapid full-stack and problem-solving prototypes.']}
]
const mern=['React.js','Node.js','Express.js','MongoDB','Tailwind CSS']
export const projects=[
 {id:'automate',name:'AutoMate',subtitle:'Vehicle Companion Platform',category:'Full-Stack',stack:mern,summary:'A full-stack vehicle tracking web app to log vehicle records, track fuel usage, set maintenance reminders, and search nearby garages.',details:'Built Express.js REST endpoints, MongoDB collections, and a responsive React dashboard.',features:['Vehicle record management','Fuel usage tracking','Maintenance reminders','Nearby garage search'],approach:'Connected a responsive React dashboard with Express REST endpoints and structured MongoDB collections to support everyday vehicle workflows.'},
 {id:'skillab',name:'Skillab',subtitle:'Skill Learning Platform',category:'Full-Stack',stack:mern,summary:'A React-based learning platform with reusable components, dynamic course pages, and mobile-friendly layouts.',details:'Organized frontend component architecture and state handling for smooth navigation across devices.',features:['Dynamic course pages','Reusable interface components','Responsive layouts','Client-side state handling'],approach:'Organized React components and state to make course navigation consistent and adaptable across desktop and mobile displays.'},
 {id:'honeypot',name:'Automated Honeypot & Threat Monitoring System',subtitle:'Windows security environment',category:'Cybersecurity',stack:['Python','PowerShell','Wireshark','Nmap','Windows'],summary:'A Windows honeypot environment engineered using Python and PowerShell to log unauthorized access attempts and record attacker behavior.',details:'Tested simulated reconnaissance scenarios and reviewed packet captures and security logs to identify suspicious traffic.',features:['Honeypot environment','Unauthorized access logging','Packet capture review','Security log analysis'],approach:'Used Python and PowerShell to collect security events, then reviewed packet captures and system logs to identify suspicious traffic in simulated scenarios.'}
]
