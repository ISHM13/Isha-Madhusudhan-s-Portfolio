/*
    Purpose: create a dynamic portfolio database, streamlining the process for adding new projects in the future.
*/

DROP TABLE IF EXISTS Portfolio;
CREATE DATABASE Portfolio;
USE Portfolio;

DROP TABLE IF EXISTS Tools;
CREATE TABLE IF NOT EXISTS Tools (
    ToolID INT PRIMARY KEY,
    Name VARCHAR(30)
);

DROP TABLE IF EXISTS DesignProjects;
CREATE TABLE IF NOT EXISTS DesignProjects (
    ProjectID INT PRIMARY KEY, 
    Title VARCHAR(30),
    MyRole VARCHAR(30),
    Completed BOOLEAN, 
    Tag VARCHAR(20),
    Description VARCHAR(100),
    Link VARCHAR(2000),
    ToolUsed VARCHAR(50),
    FOREIGN KEY (ToolUsed) REFERENCES Tools(Name)
);

DROP TABLE IF EXISTS ProgrammingProjects;
CREATE TABLE IF NOT EXISTS ProgrammingProjects (
    ProjectID INT PRIMARY KEY, 
    Title VARCHAR(30),
    MyRole VARCHAR(50),
    Completed BOOLEAN, 
    Tag VARCHAR(20),
    Description VARCHAR(1000),
    Link VARCHAR(2000),
    ToolUsed VARCHAR(50),
    FOREIGN KEY (ToolUsed) REFERENCES Tools(Name)
);

DROP TABLE IF EXISTS Experiences;
CREATE TABLE IF NOT EXISTS Experiences (
    ExperienceID INT PRIMARY KEY,
    CompanyName VARCHAR(50),
    MyRole VARCHAR(50),
    Location VARCHAR(100),
    Description VARCHAR(1000),
    StartDate DATE,
    EndDate DATE
);

