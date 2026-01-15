/*
    Purpose: create a dynamic portfolio database, streamlining the process for adding new projects in the future.
*/

DROP TABLE IF EXISTS Portfolio;
CREATE DATABASE Portfolio;
USE Portfolio;

DROP TABLE IF EXISTS Tool;
CREATE TABLE IF NOT EXISTS Tool (
    ToolID INT PRIMARY KEY,
    Name VARCHAR(30)
);

DROP TABLE IF EXISTS Project;
CREATE TABLE IF NOT EXISTS Project (
    ProjectID INT PRIMARY KEY,
    DesignProject BOOLEAN,
    ProgrammingProject BOOLEAN, 
    Title VARCHAR(30),
    MyRole VARCHAR(30),
    Completed BOOLEAN, 
    Tag VARCHAR(20),
    Description VARCHAR(1000),
    Link VARCHAR(2000),
    ToolUsed INT,
    FOREIGN KEY (ToolUsed) REFERENCES Tool(ToolID)
);

DROP TABLE IF EXISTS Experience;
CREATE TABLE IF NOT EXISTS Experience (
    ExperienceID INT PRIMARY KEY,
    CompanyName VARCHAR(50),
    MyRole VARCHAR(50),
    Location VARCHAR(100),
    StartDate DATE,
    EndDate DATE
);

INSERT INTO Tool (
    ToolID, 
    Name
) VALUES 
(1, 'Docker'), 
(2, 'VS Code'), 
(3, 'MySQL'), 
(4, 'Python'),
(5, 'HTML'),
(6, 'CSS'),
(7, 'HTML'),
(8, 'Javascript'),
(9, 'Kotlin'),
(10, 'R'),
(11, 'Figma'),
(12, 'Canva'),
(13, 'Wordpress'),
(14, 'Wix'),
(15, 'Streamlit'),
(16, 'Github'),
(17, 'React Framework'),
(18, 'IntelliJ')
(19, 'Java');

INSERT INTO Project (
    ProjectID, 
    DesignProject,
    ProgrammingProject,
    Title, 
    MyRole, 
    Completed,
    Tag, 
    Description, 
    Link, 
    ToolUsed
    ) VALUES
    (20, TRUE, TRUE, 'Personal Portfolio', 'Designer and Developer', FALSE, 'Personal', 
    'This digital archive serves as a curated record of my design evolution and technical growth. By combining a modern interface with a “Sophisticated Archivist” aesthetic, I integrated my passions of travel and photography with my professional narrative of projects and experiences. This project proved to be challenging as I had to make all decisions, from low and high fidelity design wireframes, to full-stack development, which made the process more lengthy and time consuming. However, this solo journey also proved to be a masterclass in self-discipline and organization, which are traits that can be carried on to future projects and opportunities. Ultimately, this portfolio is more than a gallery; it’s a reflection of my identity as a creator, proving that technical precision and artistic passion can co-exist in a single space.', 
    17), 
    (21, TRUE, FALSE, 'Karp Volunteer App', 'Designer', TRUE, 'Team', 
    'Serving as a Software Designer at Generate, I collaborated on Karp: a digital ecosystem designed to streamline the volunteer lifecycle through gamification. By introducing 'Karp coins,' we transformed volunteer hours into a tangible marketplace currency, addressing systemic logistics and communication gaps. My primary contributions focused on the platform’s high-traffic hubs, including the Events Homepage, comprehensive Filter systems, and the Volunteer Dashboard. I was responsible for translating dense logistical data—such as certification needs and event sign-ups—into clear, intuitive interfaces. A key highlight was my close collaboration with the engineering team; we balanced ambitious gamified features with technical feasibility to ensure a launch-ready product. This project refined my ability to organize complex information architectures while maintaining a user-centric focus on community engagement', 
    11),
    (22, TRUE, TRUE, 'Clueless Outfit Explorer', 'UI/UX Designer and Developer', TRUE, 'Team', 
    'Developed as a final database class project, Clueless is a smart fashion ecosystem designed to combat consumer disorganization and decision fatigue through wardrobe digitization. Serving as a designer and developer, I architected the general consumer experience from ER diagrams to a functional Streamlit application. My technical focus involved engineering a robust MySQL backend and integrating REST APIs into the frontend code to ensure data integrity between the wardrobe database and the UI. Key features included a dynamic 'Digital Closet' with complex filtering logic and an outfit planning dashboard designed to visualize clothing combinations. Navigating the constraints of a hard-coded deadline, coordinating meetings with team members, and teaching myself Streamlit’s framework, I balanced technical scope with user usability. This project marked a key shift in my professional narrative: moving beyond high-fidelity wireframes to mastering the full software development lifecycle.', 
    15), 
    (23, TRUE, FALSE, 'B2B New Website Components Designs', 'UI/UX Intern at Princeton IT Services', FALSE, 'Team',
    "As a UI/UX Intern at Princeton IT Services, I worked with colleagues on the initial phase of a comprehensive brand identity and digital transformation for a new B2B service website. This project required a deep dive into competitive analysis and visual research, utilizing platforms like Awwwards and Dribbble to benchmark industry standards for enterprise-level user experiences. I collaborated closely with team leadership to translate the CEO's strategic vision into tangible design assets, beginning with extensive mind-mapping and mood-boarding to define a cohesive aesthetic direction. Drawing inspiration from minimalist, high-impact design systems like Apple's, I focused on creating a clean, modern interface that prioritizes clarity and professional authority. My contributions involved the iterative design of the core landing page, logo concepts, and functional footer components, all engineered to align visual elements with corporate growth objectives. This ongoing initiative has refined my ability to manage stakeholder expectations and organize complex feature requirements into an intuitive, goal-oriented digital ecosystem.",
    11),
    (24, TRUE, FALSE, 'Division Architecture: Interactive Hero Design', 'UI/UX Intern at Princeton IT Services', TRUE, 'Team',
    "During my time at Princeton IT Services as a UI/UX intern, I was tasked, alongside my colleagues, to collaborate on re-designing the corporate hero section to provide a clear, unified gateway into the company’s diverse divisions. The objective was to transform a high-friction entry point into an intuitive discovery hub by utilizing interactive card layouts and hover-triggered details. Using iterative prototyping and designing, and incorporating important feedback from the company CEO, my colleagues and I engineered a solution that balanced detailed service descriptions with a clean, modern, scannable interface. While this iteration successfully addressed primary issues, such as navigation clarity and division visibility, it also served as a valuable case study in design constraints. I also collaborated closely with the development team to ensure the prototyping logic was accurately translated to the web, while simultaneously documenting visual critiques for future brand updates. This project significantly improved my technical proficiency in Figma's interactive features and reinforced the importance of aligning UX solutions with broader corporate theme constraints.",
    11),
    (25, TRUE, FALSE, 'Geometric Identity: Social Media Designs', 'UI/UX Intern at Princeton IT Services', TRUE, 'Team',
    "As a UI/UX and Marketing Intern at Princeton IT Services, I developed a modular suite of social media templates derived from the corporate logo's fundamental geometry. My objective was to create a 'ready-to-use' visual kit that ensures brand cohesion across all digital touchpoints. By deconstructing the logo into functional design assets, I translated abstract brand values into practical elements for framing content and anchoring layouts. This project served as a study in brand reinforcement, providing the marketing team with a versatile system that balances creative flexibility with strict identity standards. The resulting templates streamlined content creation and deepened my understanding of how micro-design elements contribute to a macro brand narrative.",
    12),
    (26, TRUE, FALSE, 'Targeted Outreach Templates', 'UI/UX Intern at Princeton IT Services', TRUE, 'Team',
    "As a Marketing Intern at Princeton IT Services, I created a collection of B2B outreach email templates optimized for Apple Authorized Reseller products. Utilizing ZoomInfo intent signals, I designed targeted communication flows for the tri-state market, balancing professional formality with high deliverability. My process integrated Material Design principles to ensure visual consistency while adhering to strict technical constraints to bypass spam filters. Through iterative feedback, I pivoted from image-heavy layouts to a streamlined, typography-focused aesthetic that prioritized message clarity. This project deepened my proficiency in Figma for non-web applications and introduced me to the complexities of mail-merge and Microsoft 365 integration. Ultimately, it served as a study in 'designing for deliverability,' balancing aesthetic goals with the functional requirements of corporate procurement.",
    11),
    (27, TRUE, TRUE, 'Focus Bloom: Gamified Focus Timer', 'Designer and Developer', FALSE, 'Team',
    "With a partner in the WeBuild WISE thought incubator cohort, I ideated the concept of Focus Bloom, a gamified mobile app addressing digital burnout and "doomscrolling" habits among university students. The project began with identifying a critical market gap: the average American consumes six hours of media daily, creating a direct correlation between excessive scrolling and poor mental health. I integrated primary student research into the narrative, revealing that 45.5% of surveyed students spend over seven hours on their phones daily, with nearly half reporting a negative impact on their academic performance. To address this, the app visualizes a behavioral solution featuring Pip, a digital (adorable) character whose growth is directly tied to the user's ability to stay focused and block social media access. By mapping out a competitive ecosystem of leaderboards, weekly challenges, and behavioral "nudges," I created a product vision that balances wellness-driven market trends with functional, high-fidelity UI/UX components.",
    11),
    (28, FALSE, TRUE, 'Storm of Crimson Game', 'Student Developer', TRUE, 'Team',
    "Storm of Crimson is a strategic two-player game played on a rectangular grid where participants compete to control rows by placing cards that exert influence over surrounding cells. As a core contributor for this project, I helped implement a robust MVC design that manages complex board states, turn-based logic, and a dynamic scoring system. This final iteration introduced a major structural shift to a per-player controller design, supporting two independent views for the Red and Blue players. I developed features for both human and automated participants, the latter utilizing four distinct AI strategies: FillFirst, MaxRowScores, ControlBoard, and a composite TryTwo approach. Key technical milestones included implementing a listener-based notification system for game-state updates, creating custom deck readers for unique player hands, and engineering comprehensive move validation to handle "illegal action" errors via interactive dialogs.",
    19),
    (29, TRUE, TRUE, 'Digital Bookshelf', 'Designer and Developer', FALSE, 'Personal',
    "TBD",
    19),
    (30, TRUE, TRUE, 'My Personal Finance Transaction Log', 'Designer and Developer', FALSE, 'Personal',
    "TBD",
    19),
    (31, TRUE, TRUE, 'The Clean Slate: Email Dashboard and Tracker', 'Designer and Developer', FALSE, 'Personal',
    "TBD",
    19);

INSERT INTO Experience (
    ExperienceID,
    CompanyName,
    MyRole,
    Location,
    StartDate,
    EndDate
) VALUES
(100, "Generate, Product Development Studio in the Sherman Center", "Software Designer", 
"Northeastern University, Boston, MA", '2025-09-01', '2025-12-13'), 
(101, "Princeton IT Services", "UI/UX Intern", "Princeton, New Jersey", '2025-07-01', '2025-08-01'), 
(102, "Princeton IT Services", "Digital Media Intern", "Princeton, New Jersey", '2023-06-01', '2023-08-01'),
(103, "Code Ninjas", "Coding Instructor", "Robbinsville, New Jersey", '2023-11-01', '2024-06-01');
