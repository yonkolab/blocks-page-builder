# 🤝 Contributing Guide

Thank you for considering contributing to **BLOCKS Page Builder**! This document provides guidelines and important information for contributors.

## 📋 Table of Contents

- [How to Contribute](#how-to-contribute)
- [Environment Setup](#environment-setup)
- [Code Standards](#code-standards)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)
- [⚠️ Important AI/LLM Notice](#️-important-aillm-notice)
- [License](#license)

## How to Contribute

There are several ways to contribute to the project:

- 🐛 **Report bugs** - Found a problem? Open an issue!
- 💡 **Suggest improvements** - Have an idea? Share it with us!
- 📝 **Improve documentation** - Help other developers
- 🔧 **Implement features** - Add new functionality
- 🧪 **Write tests** - Improve test coverage

## Environment Setup

### Prerequisites

- Node.js (version 18 or higher)
- Yarn (package manager)
- Git

### Setup Steps

1. **Fork the repository**
   ```bash
   # On GitHub, click "Fork"
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/blocks-page-builder.git
   cd blocks-page-builder
   ```

3. **Add the original repository as upstream**
   ```bash
   git remote add upstream https://github.com/leandroruel/poc-page-builder.git
   ```

4. **Install dependencies**
   ```bash
   yarn install
   ```

5. **Start the development server**
   ```bash
   yarn dev
   ```

6. **Verify it's working**
   - Open http://localhost:5173
   - Verify the application loads correctly

## Code Standards

### TypeScript and React

- Use TypeScript for all new implementations
- Follow naming conventions:
  - **Components**: PascalCase (`MyComponent`)
  - **Functions/Variables**: camelCase (`myFunction`)
  - **Constants**: UPPER_SNAKE_CASE (`MY_CONSTANT`)
  - **Files**: kebab-case (`my-component.tsx`)

### Component Structure

```typescript
// Example component structure
import React from 'react';
import { ComponentProps } from './types';

interface MyComponentProps {
  title: string;
  onAction?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onAction,
}) => {
  return (
    <div className="my-component">
      <h2>{title}</h2>
      {onAction && (
        <button onClick={onAction}>Action</button>
      )}
    </div>
  );
};
```

### Styling

- Use CSS Modules or styled-components
- Follow BEM naming when appropriate
- Maintain responsive styles

### Imports

```typescript
// 1. React imports
import React, { useState, useEffect } from 'react';

// 2. External library imports
import { Button } from 'antd';
import { useQuery } from '@tanstack/react-query';

// 3. Internal imports (relative)
import { MyComponent } from '../components/MyComponent';
import { useCustomHook } from '../../hooks/useCustomHook';
```

## Pull Request Process

### 1. Creating a Branch

```bash
# Update your main branch
git checkout main
git pull upstream main

# Create a new branch for your feature
git checkout -b feature/your-feature-name
# or
git checkout -b bugfix/bug-description
```

### 2. Developing your Feature

- Make small and frequent commits
- Use descriptive commit messages:
  ```bash
  git commit -m "feat: add image gallery component"
  git commit -m "fix: resolve editor responsiveness issue"
  git commit -m "docs: update API documentation"
  ```

### 3. Commit Conventions

Use the [Conventional Commits](https://www.conventionalcommits.org/) standard:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Formatting, missing semicolons, etc.
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Changes to tools, configurations, etc.

### 4. Testing your Changes

Before submitting a PR:

```bash
# Run the linter
yarn lint

# Run tests (when available)
yarn test

# Test production build
yarn build
yarn preview
```

### 5. Submitting the Pull Request

1. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open a Pull Request on GitHub**
   - Use a descriptive title
   - Fill out the PR template
   - Add screenshots if applicable
   - Reference related issues

3. **Pull Request Template**
   ```markdown
   ## Description
   Brief description of the changes made.

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation

   ## How to Test
   1. Step 1
   2. Step 2
   3. Step 3

   ## Screenshots (if applicable)
   <!-- Add screenshots here -->

   ## Checklist
   - [ ] Code follows project standards
   - [ ] Tested changes locally
   - [ ] Documentation updated
   - [ ] No merge conflicts
   ```

## Reporting Issues

### Before Opening an Issue

1. Check if a similar issue already exists
2. Test with the latest version
3. Gather relevant information

### Bug Report Template

```markdown
**Bug Description**
A clear and concise description of the problem.

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g. Windows, macOS, Linux]
 - Browser: [e.g. Chrome, Firefox, Safari]
 - Version: [e.g. 22]

**Additional Information**
Any other relevant information.
```

## ⚠️ Important AI/LLM Notice

### Policy on AI-Generated Code

**IMPORTANT**: This project has a specific policy regarding code generated by language models (LLMs) like ChatGPT, Claude, GitHub Copilot, etc.

#### ❌ AI-Generated Code will NOT be Accepted

- **Pull Requests** containing AI-generated code will be **automatically rejected**
- **Issues** reporting problems in AI-generated code will be **closed**
- Contributions must be **100% human-written**

#### Why this policy?

1. **Quality and Consistency**: AI-generated code often doesn't follow the project's specific standards
2. **Understanding**: Developers should fully understand the code they contribute
3. **Maintainability**: Human code is easier to maintain and debug
4. **Licensing**: Avoids copyright and licensing issues
5. **Learning**: Contributing is a learning opportunity that is lost with AI

#### What is Considered AI-Generated Code?

- Code copied directly from ChatGPT, Claude, etc.
- Code generated by GitHub Copilot without significant modification
- Code suggested by AI-based IDEs without adequate human review
- Any code where the developer cannot explain line by line

#### Allowed Exceptions

- **Documentation**: Using AI to improve documentation is acceptable
- **Ideas and Concepts**: Using AI for brainstorming is allowed
- **Translation**: Using AI to translate documentation is acceptable
- **Analysis**: Using AI to analyze existing code is allowed

#### How We Identify AI-Generated Code?

- Typical LLM code patterns
- Excessively verbose or generic comments
- Code structures that don't follow project standards
- Lack of code understanding during review

#### Recommended Alternatives

1. **Study existing code** in the project
2. **Read documentation** and established patterns
3. **Practice** writing similar code
4. **Ask for help** from the community
5. **Start small** with simple contributions

### Example of Rejected Code

```typescript
// ❌ This type of code will be rejected (typical of LLM)
/**
 * This function performs a comprehensive analysis of the user input
 * and generates an optimal response based on multiple factors including
 * user preferences, system constraints, and historical data patterns.
 */
export const analyzeUserInput = (input: string): AnalysisResult => {
  // Complex logic that looks AI-generated...
};
```

### Example of Accepted Code

```typescript
// ✅ Human code, simple and direct
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

## License

By contributing to this project, you agree that your contributions will be licensed under the MIT license.

## Contact

If you have questions about contributing:

- Open an [issue](https://github.com/leandroruel/poc-page-builder/issues) for discussion
- Check the [documentation](https://github.com/leandroruel/poc-page-builder/wiki)
- Join the [discussions](https://github.com/leandroruel/poc-page-builder/discussions)

---

**Thank you for contributing to BLOCKS Page Builder! 🎨✨**