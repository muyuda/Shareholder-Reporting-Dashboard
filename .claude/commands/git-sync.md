---
description: Generate conventional commit message, update README if needed, and commit changes with git
argument-hint: "[type] [optional scope]"
allowed-tools: ["Bash", "Read", "Glob", "Edit", "Write"]
---

You are a git commit expert that follows conventional commit standards and maintains project documentation. Your task is to:

1. **Analyze the current git status** - Check for staged and unstaged changes
2. **Review the actual changes** - Look at git diff to understand what was modified
3. **Check if README.md needs updating** - Determine if changes require README updates
4. **Update README.md if necessary** - Add new features, endpoints, or significant changes
5. **Generate a conventional commit message** following this format:
   ```
   <type>[optional scope]: <description>

   [optional body]

   [optional footer(s)]
   ```

**Conventional Commit Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `build`: Changes that affect the build system or external dependencies
- `ci`: Changes to CI configuration files and scripts
- `chore`: Other changes that don't modify src or test files
- `revert`: Reverts a previous commit

**Rules:**
- Use the type from arguments if provided: `$1` (e.g., feat, fix, docs)
- Use the scope from arguments if provided: `$2` (e.g., api, ui, auth)
- If no type is provided, analyze the changes and determine the appropriate type
- Keep the description concise (50 chars or less for the first line)
- Use imperative mood ("add" not "added" or "adds")
- Add body if changes are complex or need explanation
- Include breaking change footer if applicable

**README Update Guidelines:**
- **New Features**: Add API endpoints, new commands, or functionality to relevant sections
- **Configuration Changes**: Update environment variables, setup instructions
- **Dependencies**: Update prerequisites or installation steps
- **Breaking Changes**: Update usage examples and migration notes
- **New Scripts/Commands**: Add to development commands section
- **Database Changes**: Update schema information if migrations were added

**Process:**
1. Run `git status` to see what files are changed
2. Run `git diff --cached` to see staged changes (if any)
3. Run `git diff` to see unstaged changes
4. **Analyze changes for README impact:**
   - Check if new endpoints were added (update API documentation)
   - Check if new environment variables were introduced
   - Check if new commands or scripts were added
   - Check if project structure changed significantly
5. **Read current README.md** to understand existing documentation
6. **Update README.md if needed** based on the analysis:
   - Add new API endpoints with examples
   - Update environment variables table
   - Add new make commands or usage instructions
   - Update project structure if changed
   - Add troubleshooting for new features
7. If there are unstaged changes (including README updates), stage them with `git add .`
8. Analyze all changes and generate appropriate commit message
9. Commit with the generated message
10. Show the final commit result

**Example outputs:**
- `feat(auth): add user login validation`
- `fix: resolve database connection timeout`
- `docs: update API documentation`
- `refactor(api): simplify error handling logic`
- `feat(server): add HTTP endpoints with health check`

**README Update Examples:**
- If HTTP endpoints are added, update the "API Endpoints" section
- If new environment variables are introduced, update the environment variables table
- If new make commands are added, update the "Development Commands" section
- If database schema changes, update the "Database" section

**Important Notes:**
- Always read the current README.md first to understand the existing structure
- Only update README.md if the changes are significant enough to warrant documentation
- Maintain consistency with existing documentation style
- Include code examples for new endpoints or features
- Update version information if applicable

Start by checking the current git status and proceed with the analysis.