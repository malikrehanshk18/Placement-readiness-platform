export const SKILL_CATEGORIES = {
    coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
    languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go'],
    web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL'],
    data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
    cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest']
};

export const extractSkills = (text) => {
    const detected = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };
    const lowerText = text.toLowerCase();
    let foundAny = false;

    Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
        const found = skills.filter(skill => {
            const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
            return regex.test(lowerText);
        });
        if (found.length > 0) {
            detected[category] = found;
            foundAny = true;
        }
    });

    if (!foundAny) {
        detected.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    return detected;
};

export const getCompanyIntel = (companyName) => {
    const enterpriseList = ['Amazon', 'Google', 'Microsoft', 'Meta', 'Apple', 'Infosys', 'TCS', 'Wipro', 'Accenture', 'IBM', 'Oracle'];
    const isEnterprise = enterpriseList.some(c => companyName?.toLowerCase().includes(c.toLowerCase()));

    if (!companyName) return null;

    return {
        company: companyName,
        industry: "Technology Services",
        size: isEnterprise ? "Enterprise (2000+)" : "Startup (<200)",
        hiringFocus: isEnterprise ? "Structured DSA + Core Fundamentals" : "Practical Problem Solving + Stack Depth"
    };
};

export const getRoundMapping = (intel, detectedSkills) => {
    const rounds = [];
    const isEnterprise = intel?.size?.includes("Enterprise");
    const hasWeb = detectedSkills.web?.length > 0;

    if (isEnterprise) {
        rounds.push({
            roundTitle: "Round 1: Online Test",
            focusAreas: ["DSA", "Aptitude", "Core CS"],
            whyItMatters: "Initial filter for analytical and speed-solving abilities."
        });
        rounds.push({
            roundTitle: "Round 2: Technical Interview 1",
            focusAreas: ["DSA", "Core Fundamentals"],
            whyItMatters: "Verifies depth of technical understanding and problem solving."
        });
        rounds.push({
            roundTitle: "Round 3: Technical Interview 2",
            focusAreas: ["Projects", "System Design Basics"],
            whyItMatters: "Checks implementation experience and architectural thinking."
        });
        rounds.push({
            roundTitle: "Round 4: HR / Managerial",
            focusAreas: ["Culture Fit", "Behavioral"],
            whyItMatters: "Ensures alignment with company values and long-term potential."
        });
    } else {
        rounds.push({
            roundTitle: "Round 1: Practical Coding",
            focusAreas: hasWeb ? ["React/Node Tasks"] : ["Functional Coding"],
            whyItMatters: "Demonstrates ability to ship working code immediately."
        });
        rounds.push({
            roundTitle: "Round 2: System Discussion",
            focusAreas: ["Project Depth", "Stack Expertise"],
            whyItMatters: "Evaluates how well you understand the tools you use."
        });
        rounds.push({
            roundTitle: "Round 3: Culture Fit",
            focusAreas: ["Startup Mindset", "Ownership"],
            whyItMatters: "Determines if you can thrive in a fast-paced environment."
        });
    }
    return rounds;
};

export const generatePlan = (detectedSkills) => {
    const hasFrontend = detectedSkills.web?.includes('React') || detectedSkills.web?.includes('Next.js');

    return [
        { day: 'Day 1-2', focus: 'Basics + Core CS', tasks: ['Review OOP principles', 'OS Fundamentals (Processes/Threads)', 'DBMS ACID properties'] },
        { day: 'Day 3-4', focus: 'DSA + Coding Practice', tasks: ['Arrays & Strings', 'Linked Lists & Trees', 'Time/Space Complexity analysis'] },
        { day: 'Day 5', focus: 'Project + Resume Alignment', tasks: [`Refine ${hasFrontend ? 'Frontend' : 'Technical'} projects`, 'Update experience sections'] },
        { day: 'Day 6', focus: 'Mock Interview Questions', tasks: ['Explain project architecture', 'Solve medium-level LeetCode problem'] },
        { day: 'Day 7', focus: 'Revision + Weak Areas', tasks: ['Quick revision of cheat sheets', 'Review missed concepts from mocks'] }
    ];
};

export const generateChecklist = (detectedSkills) => {
    return [
        { roundTitle: 'Round 1: Aptitude / Basics', items: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'C/C++ basics', 'Pointers/Memory management'] },
        { roundTitle: 'Round 2: DSA + Core CS', items: ['Complexity Analysis', 'Dynamic Programming', 'Graph Theory', 'SQL Queries', 'System Design Basics'] },
        { roundTitle: 'Round 3: Tech Interview', items: ['Deep dive into projects', 'Code optimization', 'Refactoring questions', ...Object.values(detectedSkills).flat().slice(0, 3).map(s => `${s} internals`)] },
        { roundTitle: 'Round 4: Managerial / HR', items: ['Why this company?', 'Strengths/Weaknesses', 'Conflict management', 'Salary expectations'] }
    ];
};

export const generateQuestions = (detectedSkills) => {
    const questions = [];
    const flatSkills = Object.values(detectedSkills).flat();

    if (flatSkills.includes('SQL')) questions.push("Explain indexing and when it helps.");
    if (flatSkills.includes('React')) questions.push("Explain state management options in React.");
    if (flatSkills.includes('DSA')) questions.push("How would you optimize search in sorted data?");
    if (flatSkills.includes('JavaScript')) questions.push("What is event looping and closures?");
    if (flatSkills.includes('Java')) questions.push("Explain the difference between Overloading and Overriding.");

    const generic = [
        "Tell me about a challenging bug you fixed.",
        "Difference between monolithic and microservices architecture?",
        "How do you ensure code quality in your projects?",
        "Explain the concept of RESTful APIs.",
        "What is the importance of CI/CD in modern development?"
    ];

    while (questions.length < 10) {
        questions.push(generic[questions.length % generic.length]);
    }

    return questions.slice(0, 10);
};

export const calculateBaseScore = (data) => {
    let score = 35;
    const { company, role, jdText, detectedSkills } = data;

    const categoriesCount = Object.entries(detectedSkills).filter(([_, skills]) => skills.length > 0).length;
    score += Math.min(categoriesCount * 5, 30);

    if (company && company.trim().length > 0) score += 10;
    if (role && role.trim().length > 0) score += 10;
    if (jdText && jdText.length > 800) score += 10;

    return Math.min(score, 100);
};


