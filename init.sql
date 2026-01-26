/*
    Purpose: create a dynamic portfolio database
*/
USE Portfolio;

DROP TABLE IF EXISTS Experience;
DROP TABLE IF EXISTS Project;
DROP TABLE IF EXISTS Tool;

CREATE TABLE Tool (
    ToolID INT PRIMARY KEY,
    Name VARCHAR(30)
);

CREATE TABLE Project (
    ProjectID INT PRIMARY KEY AUTO_INCREMENT,
    DesignProject BOOLEAN,
    ProgrammingProject BOOLEAN, 
    Title VARCHAR(100), -- Increased length for your titles
    MyRole VARCHAR(100), 
    Completed BOOLEAN, 
    Tag VARCHAR(50),
    Description TEXT, -- Using TEXT for your long descriptions
    Link VARCHAR(2000),
    ToolUsed INT,
    FOREIGN KEY (ToolUsed) REFERENCES Tool(ToolID)
);

CREATE TABLE Experience (
    ExperienceID INT PRIMARY KEY AUTO_INCREMENT,
    CompanyName VARCHAR(100),
    MyRole VARCHAR(100),
    Location VARCHAR(100),
    StartDate DATE,
    EndDate DATE
);

INSERT INTO Tool (ToolID, Name) VALUES 
(1, 'Docker'), (2, 'VS Code'), (3, 'MySQL'), (4, 'Python'), (5, 'HTML'), 
(6, 'CSS'), (7, 'HTML_alt'), (8, 'Javascript'), (9, 'Kotlin'), (10, 'R'), 
(11, 'Figma'), (12, 'Canva'), (13, 'Wordpress'), (14, 'Wix'), (15, 'Streamlit'), 
(16, 'Github'), (17, 'React Framework'), (18, 'IntelliJ'), (19, 'Java');

-- Note: I removed ProjectID from the list so AUTO_INCREMENT handles it
INSERT INTO Project (
    DesignProject, ProgrammingProject, Title, MyRole, Completed, Tag, Description, ToolUsed
) VALUES
(TRUE, TRUE, 'Personal Portfolio', 'Designer and Developer', FALSE, 'Personal', 'This digital archive serves as a curated record of my design evolution...', 17),
(TRUE, FALSE, 'Karp Volunteer App', 'Designer', TRUE, 'Team', 'Serving as a Software Designer at Generate...', 11),
(TRUE, TRUE, 'Clueless Outfit Explorer', 'UI/UX Designer and Developer', TRUE, 'Team', 'Developed as a final database class project...', 15),
(TRUE, FALSE, 'B2B New Website Components Designs', 'UI/UX Intern', FALSE, 'Team', 'As a UI/UX Intern at Princeton IT Services...', 11),
(TRUE, FALSE, 'Division Architecture: Interactive Hero Design', 'UI/UX Intern', TRUE, 'Team', 'During my time at Princeton IT Services...', 11),
(TRUE, FALSE, 'Geometric Identity: Social Media Designs', 'UI/UX Intern', TRUE, 'Team', 'As a UI/UX and Marketing Intern...', 12),
(TRUE, FALSE, 'Targeted Outreach Templates', 'Marketing Intern', TRUE, 'Team', 'As a Marketing Intern at Princeton IT Services...', 11),
(TRUE, TRUE, 'Focus Bloom: Gamified Focus Timer', 'Designer and Developer', FALSE, 'Team', 'With a partner in the WeBuild WISE...', 11),
(FALSE, TRUE, 'Storm of Crimson Game', 'Student Developer', TRUE, 'Team', 'Storm of Crimson is a strategic two-player game...', 19),
(TRUE, TRUE, 'Digital Bookshelf', 'Designer and Developer', FALSE, 'Personal', 'TBD', 19),
(TRUE, TRUE, 'My Personal Finance Transaction Log', 'Designer and Developer', FALSE, 'Personal', 'TBD', 19),
(TRUE, TRUE, 'The Clean Slate: Email Dashboard and Tracker', 'Designer and Developer', FALSE, 'Personal', 'TBD', 19);

INSERT INTO Experience (CompanyName, MyRole, Location, StartDate, EndDate) VALUES
('Generate, Product Development Studio', 'Software Designer', 'Boston, MA', '2025-09-01', '2025-12-13'), 
('Princeton IT Services', 'UI/UX Intern', 'Princeton, NJ', '2025-07-01', '2025-08-01'), 
('Princeton IT Services', 'Digital Media Intern', 'Princeton, NJ', '2023-06-01', '2023-08-01'),
('Code Ninjas', 'Coding Instructor', 'Robbinsville, NJ', '2023-11-01', '2024-06-01');