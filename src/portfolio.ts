export const profile = {
  name: 'Youssef Rabei',
  role: 'Software Test Engineer',
  intro: 'I test, validate and automate software with a quality-first mindset. Turning requirements into reliable digital experiences.',
  github: 'https://github.com/YoussefRabei',
  linkedin: 'https://www.linkedin.com/in/youssef-rabei/',
  cv: 'youssef-rabei-resume.pdf',
  credential: { title: 'ISTQB® CTFL v4', date: 'Mar 2026', detail: 'Certified Tester Foundation Level.' },
  education: { title: 'B.Sc. in Computer Science', university: 'October 6 University', dates: '2020 — 2024', detail: 'GPA 3.0 (Very Good). Graduation project rated Excellent.' },
  languages: ['Arabic · Native', 'English · Professional proficiency'],
}

export const experience = [
  { company: 'Fawry', title: 'Business Ops Executive & UAT Tester', dates: 'Nov 2025 — Present', details: ['Design and execute UAT, report defects and verify fixes.', 'Perform functional, exploratory and regression testing, and validate REST APIs with Postman.', 'Collaborate with QA, engineering and business stakeholders to investigate defects.'] },
  { company: 'iSchool', title: 'Coding Instructor', dates: 'Jul 2025 — Sep 2025', details: ['Guided students through hands-on coding projects and challenges.', 'Explained programming concepts and helped students debug code and develop problem-solving skills.'] },
  { company: 'Banque Misr', title: 'Software Testing Intern', dates: 'Jul 2023 — Aug 2023', details: ['Designed and executed manual functional test cases.', 'Documented defects in Jira and validated API responses, status codes and error handling with Postman.'] },
]

export const skills = [
  { title: 'Manual testing', tools: ['Test case design', 'Functional testing', 'UAT', 'Exploratory testing', 'Defect reporting', 'Regression testing'] },
  { title: 'Automation testing', tools: ['Playwright', 'TypeScript', 'Locators', 'Assertions', 'UI automation', 'Page Object Model'] },
  { title: 'API testing', tools: ['Postman', 'REST APIs', 'JSON', 'JavaScript assertions'] },
  { title: 'Test management', tools: ['Jira', 'Zephyr', 'Trello', 'Git', 'GitHub'] },
  { title: 'Database and programming', tools: ['SQL Server', 'Database testing', 'JavaScript', 'TypeScript', 'C#', 'C++'] },
  { title: 'Methodologies', tools: ['Agile', 'Scrum', 'SDLC', 'STLC'] },
]

export const categories = ['Automation', 'API', 'Manual'] as const
export type Category = typeof categories[number]
export type Project = {
  id: 'orange' | 'trello' | 'bank' | 'commerce' | 'health'
  title: string
  category: Category
  overview: string
  scope: string[]
  methodology: string
  tools: string[]
  deliverables: string
  repository?: string
  source?: string
}

export const projects: Project[] = [
  {
    id: 'orange', title: 'OrangeHRM Automation Framework', category: 'Automation',
    overview: 'UI automation for the public OrangeHRM demo using Playwright and TypeScript.',
    scope: ['Authentication and invalid credentials', 'Employee search, creation and required-field validation', 'Admin form fields and UI navigation'],
    methodology: 'Data-driven, cross-browser UI testing using the Page Object Model, typed fixtures and web-first assertions.',
    tools: ['Playwright', 'TypeScript', 'POM', 'GitHub Actions', 'Allure'],
    deliverables: 'Public source code, automated tests, typed fixtures, test data and a CI workflow. Execution generates Playwright HTML and Allure reports.',
    repository: 'https://github.com/YoussefRabei/orangehrm-playwright-automation',
  },
  {
    id: 'trello', title: 'Trello REST API Testing', category: 'API',
    overview: 'Positive and negative API scenarios for Trello REST endpoints.',
    scope: ['CRUD operations', 'HTTP status codes and JSON responses', 'Error handling'],
    methodology: 'Postman collections with environment variables and JavaScript assertions.',
    tools: ['Postman', 'REST APIs', 'JavaScript'],
    deliverables: 'Postman collections and assertions are documented in the CV. No public collection was supplied.',
  },
  {
    id: 'bank', title: 'Online Banking System', category: 'Manual',
    overview: 'Functional, negative and regression testing of banking workflows.',
    scope: ['Banking workflows', 'Expected and negative scenarios', 'Regression checks'],
    methodology: 'Manual functional, negative and regression testing with requirements traceability.',
    tools: ['Manual testing', 'Regression', 'Jira'],
    deliverables: 'Test cases, a requirements traceability matrix, test reports and Jira defect reports are documented in the CV. Public copies were not supplied.',
  },
  {
    id: 'commerce', title: 'E-Commerce Web Application', category: 'Manual',
    overview: 'End-to-end testing of online shopping workflows.',
    scope: ['Login and product search', 'Cart and checkout', 'Orders and defect documentation'],
    methodology: 'Manual end-to-end scenarios with reproducible defect reports and evidence.',
    tools: ['E2E', 'Manual testing', 'Jira'],
    deliverables: 'Jira defect reports with reproduction steps and evidence are documented in the CV. Public copies were not supplied.',
  },
  {
    id: 'health', title: 'OpenMRS Healthcare System', category: 'Manual',
    overview: 'Manual testing of patient registration and clinical workflows.',
    scope: ['Patient registration and search', 'Patient profiles', 'Clinical workflows'],
    methodology: 'Manual testing and Jira defect tracking, as described in the supplied V2 portfolio.',
    tools: ['Manual testing', 'Jira'],
    deliverables: 'The V2 portfolio describes defect documentation and tracking in Jira. No public evidence or repository was supplied.',
    source: 'Scope from the supplied V2 portfolio. This project is not listed in the CV.',
  },
]
