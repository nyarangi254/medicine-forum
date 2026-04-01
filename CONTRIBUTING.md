# Contribution Guidelines

Thank you for your interest in contributing to Medicine Made Easy!

## How to Contribute

### Reporting Bugs

1. Check if the bug is already reported
2. Create an issue with:
   - Clear title
   - Description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

### Suggesting Features

1. Create an issue with:
   - Clear title
   - Feature description
   - Use case/motivation
   - Potential implementation details

### Code Contributions

1. Fork the repository
2. Create a feature branch:
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. Make your changes:
   - Follow existing code style
   - Add comments for complex logic
   - Keep commits atomic and clear

4. Test your changes:
   ```bash
   npm run build
   npm run lint
   ```

5. Commit with clear messages:
   ```bash
   git commit -m "Add amazing feature"
   git commit -m "Fix issue #123"
   ```

6. Push to your fork:
   ```bash
   git push origin feature/amazing-feature
   ```

7. Create a Pull Request with:
   - Clear title
   - Description of changes
   - Reference to related issues
   - Testing instructions

## Code Style

- Use Vue 3 Composition API
- Use meaningful variable names
- Add JSDoc comments for functions
- Keep functions small and focused
- Follow existing patterns

## Commit Message Format

```
type: subject line (max 50 chars)

body (wrap at 72 chars, explain why not what)

footer (reference issues with #123)
```

Types: feat, fix, docs, style, refactor, test, chore

Example:
```
feat: add AI search functionality

Implement semantic search across documents using Firestore
queries. Allows filtering by keywords and document type.

Closes #42
```

## Pull Request Process

1. Ensure all tests pass
2. Update documentation
3. Increase version numbers if needed
4. Request review from maintainers
5. Address feedback promptly
6. Squash commits before merge if needed

## Development Setup

```bash
# Clone your fork
git clone https://github.com/yourname/medicine-made-easy.git
cd medicine-made-easy

# Install dependencies
npm install

# Start development
npm run dev

# Run linting
npm run lint

# Build for production
npm run build
```

## Testing

- Test all new features locally
- Test on different devices/browsers
- Test payment flow thoroughly
- Test admin functionality
- Test edge cases

## Questions?

Feel free to:
- Create a discussion
- Comment on related issues
- Ask in pull requests

## Code of Conduct

Be respectful, inclusive, and collaborative. Harassment or discrimination is not tolerated.

---

Happy contributing!
