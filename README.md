# SimplePlans

**Healthcare is complicated. Choosing a plan shouldn't be.**

## Overview

SimplePlans is a free, accessible web application designed to help individuals and families understand health insurance, compare healthcare plans, and make informed financial decisions.

The application combines plain-language educational resources with interactive financial modeling to simplify the process of evaluating health insurance options.

## Motivation

Navigating the American healthcare system can be overwhelming. Unfamiliar terminology, complicated insurance policies, and unclear financial implications make choosing a health insurance plan unnecessarily difficult.

SimplePlans was created to address this problem by making health insurance education and comparison tools accessible to everyone, regardless of their education, income, or previous knowledge of healthcare.

## Intended Audience

- Individuals evaluating employer-sponsored health insurance.
- Individuals navigating HealthCare.gov and Marketplace insurance options.
- Young adults selecting health insurance for the first time.
- Self-employed individuals and independent contractors.
- Families anticipating significant healthcare expenses.

## Planned Features

- **Health Insurance 101:** Beginner-friendly educational resources explaining how health insurance works.
- **Insurance Calculator:** Financial estimates for one or two manually entered insurance plans.
- **Scenario Modeling:** Interactive adjustment of anticipated annual medical expenses.
- **Financial Visualizations:** Simple visual breakdowns of premiums, estimated out-of-pocket expenses, and total annual costs.
- **Common Scenarios:** Relatable, hypothetical examples illustrating health insurance decisions and financial tradeoffs.
- **Healthcare Glossary:** Searchable definitions of common health insurance terminology.
- **Frequently Asked Questions:** Plain-language answers to common health insurance questions.
- **Marketplace Education:** Resources for understanding and navigating HealthCare.gov.

## Technology Stack

| Technology   | Purpose                                    |
| ------------ | ------------------------------------------ |
| React        | User interface                             |
| TypeScript   | Application logic and type safety          |
| Vite         | Development and build tooling              |
| React Router | Client-side navigation                     |
| Tailwind CSS | Styling and responsive design              |
| Fontsource   | Locally hosted typography                  |
| ESLint       | Code quality and static analysis           |
| Prettier     | Code formatting                            |
| Vitest       | Unit testing                               |
| Playwright   | End-to-end testing                         |
| npm          | Dependency management                      |
| Git          | Version control                            |
| GitHub       | Repository hosting and project management  |
| Vercel       | Planned application hosting and deployment |

## Architecture

SimplePlans is designed as a client-side single-page application. Insurance plan information is manually entered by users, and financial calculations will be performed locally within their browsers.

The application separates presentation, application state, and financial calculation logic to promote maintainability, reusability, and testability.

The initial release will not require:

- A backend server.
- A database.
- User accounts or authentication.
- Persistent storage of user-entered insurance information.
- Integration with insurance providers.
- A database of existing insurance plans.

This approach prioritizes privacy, simplicity, accessibility, and maintainability.

## Design System

SimplePlans combines neo-brutalist web design with visual influences from independent music culture.

The visual identity emphasizes bold typography, expressive colors, hard shadows, thick borders, playful illustrations, and straightforward language.

### Color Palette

| Color         | Hex       |
| ------------- | --------- |
| Electric Lime | `#DFFF43` |
| Lavender      | `#B6A1F4` |
| Coral         | `#FF785B` |
| Golden Yellow | `#F5D66D` |
| Warm Cream    | `#F5F1E6` |
| Ink Black     | `#171717` |

### Typography

| Typeface      | Purpose                                  |
| ------------- | ---------------------------------------- |
| Space Grotesk | Headings and branding                    |
| Inter         | Body text and forms                      |
| Space Mono    | Financial figures and numerical displays |

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/jeremywolda/simpleplans.git
cd simpleplans
```

Install project dependencies:

```bash
npm ci
```

Install the Chromium browser for end-to-end testing:

```bash
npx playwright install chromium
```

### Local Development

Start the development server:

```bash
npm run dev
```

The application is available at `http://localhost:5173` by default.

### Production Build

Generate a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Commands

| Command                | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server                       |
| `npm run build`        | Compile TypeScript and generate a production build |
| `npm run preview`      | Preview the production build locally               |
| `npm run lint`         | Run ESLint                                         |
| `npm run format`       | Format project files with Prettier                 |
| `npm run format:check` | Verify code formatting                             |
| `npm test`             | Run unit tests                                     |
| `npm run test:watch`   | Run unit tests in watch mode                       |
| `npm run test:e2e`     | Run end-to-end browser tests                       |
| `npm run test:e2e:ui`  | Open the Playwright testing interface              |

## Testing

SimplePlans uses two complementary testing frameworks:

- **Vitest:** Unit testing for application logic, financial calculations, and input validation.
- **Playwright:** End-to-end testing for navigation, user interactions, and application behavior.

Unit tests are located in `src/tests/`.

End-to-end tests are located in `e2e/`.

## Project Documentation

Detailed project documentation is maintained in the `docs/` directory.

| Document                                   | Description                                           |
| ------------------------------------------ | ----------------------------------------------------- |
| [Project Charter](docs/project-charter.md) | Project purpose, objectives, and scope                |
| [Requirements](docs/requirements.md)       | Functional and non-functional requirements            |
| [User Stories](docs/user-stories.md)       | User needs and acceptance criteria                    |
| [System Design](docs/system-design.md)     | Technical architecture and application logic          |
| [UI/UX Design](docs/ui-ux-design.md)       | Visual identity, page layouts, and interaction design |

## Development Workflow

SimplePlans follows GitHub Flow, using purpose-specific branches, descriptive commits, and pull requests to integrate changes into the main branch.

Formatting, linting, production builds, and automated tests are used to verify changes throughout development.

## Development Status

SimplePlans is currently in active development.

- [x] Phase 1 — Project Planning
- [x] Phase 2 — System Design
- [x] Phase 3 — UI/UX Design
- [x] Phase 4 — Development Environment
- [ ] Phase 5 — Application Development
- [ ] Phase 6 — Testing and Quality Assurance
- [ ] Phase 7 — Deployment
- [ ] Phase 8 — Portfolio Presentation

## Disclaimer

SimplePlans is an independent educational project. It is not affiliated with insurance providers or government healthcare programs.

The creator is not a healthcare or insurance professional. The application is intended for educational and informational purposes and does not provide professional medical, insurance, or financial advice.

Financial projections are estimates based on user-provided information and documented assumptions. Users should verify coverage details and costs with their insurance providers before making enrollment decisions.
