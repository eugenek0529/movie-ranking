# security.md

## Project Security Guidelines

**Goal:** Ensure all projects maintain strong security practices and protect sensitive data.

### Key Principles

1. **Environment & Secrets**
   - Use `.env` files to store sensitive data (API keys, credentials).
   - Never hardcode secrets directly in code.
   - Add `.env` to `.gitignore` to prevent accidental commits.

2. **Access Control**
   - Limit access to authorized users only.
   - Apply least-privilege principle for resources.

3. **Input Validation & Sanitization**
   - Validate and sanitize all user inputs.
   - Prevent injection attacks and XSS vulnerabilities.

4. **Rate Limiting & API Security**
   - Apply rate limits to prevent abuse and DDoS attacks.
   - Require authentication/authorization for sensitive endpoints.

5. **Dependencies**
   - Keep dependencies up-to-date.
   - Audit third-party packages for security risks.

6. **Network & Transport Security**
   - Use HTTPS for all communications.
   - Avoid exposing unnecessary ports or endpoints.

7. **Logging & Monitoring**
   - Log security-related events.
   - Monitor for suspicious activity and respond promptly.

8. **Code Management**
   - Use `.gitignore` to exclude sensitive files.
   - Review code for security before merging.

9. **Education & Awareness**
   - Follow security best practices.
   - Stay updated on security vulnerabilities relevant to your stack.

**Outcome:** A comprehensive security baseline covering secrets, code practices, rate limits, and monitoring to reduce vulnerabilities and protect data across all projects.