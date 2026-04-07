# CONVENTIONS.md

## Code Conventions

**Goal:** Consistent, readable code across all projects regardless of stack.

---

### 1. Naming & Casing

| Type                | Convention       | Example                                |
| ------------------- | ---------------- | -------------------------------------- |
| Variables           | camelCase        | `userData`, `isLoading`                |
| Functions           | camelCase        | `getUserById()`, `handleSubmit()`      |
| Components          | PascalCase       | `UserCard`, `ReservationForm`          |
| Files (components)  | PascalCase       | `UserCard.tsx`, `ReservationForm.tsx`  |
| Files (utils/hooks) | camelCase        | `useAuth.ts`, `formatDate.ts`          |
| Constants           | UPPER_SNAKE_CASE | `MAX_REQUESTS`, `API_TIMEOUT`          |
| Types / Interfaces  | PascalCase       | `UserType`, `ReservationPayload`       |
| Database tables     | snake_case       | `user_profiles`, `reservation_slots`   |
| DB columns          | snake_case       | `created_at`, `user_id`                |
| API routes          | kebab-case       | `/api/user-profile`, `/api/time-slots` |
| CSS classes         | kebab-case       | `btn-primary`, `card-wrapper`          |
| Env vars            | UPPER_SNAKE_CASE | `DATABASE_URL`, `JWT_SECRET`           |

---

### 2. File & Folder Structure

**Next.js**

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── api/
│   │   └── [route]/route.ts
│   └── layout.tsx
├── components/
│   ├── ui/           ← reusable base (Button, Input, Modal)
│   └── features/     ← feature-specific (ReservationCard, MenuList)
├── hooks/            ← useAuth.ts, useFetch.ts
├── lib/              ← db.ts, api.ts, utils.ts
├── types/            ← index.ts or per-domain (user.ts, reservation.ts)
└── constants/        ← index.ts
```

**Node.js / Express**

```
src/
├── routes/           ← userRoutes.ts, reservationRoutes.ts
├── controllers/      ← userController.ts
├── middleware/       ← auth.ts, rateLimiter.ts, validate.ts
├── services/         ← userService.ts (business logic)
├── models/           ← userModel.ts (DB queries)
├── utils/            ← formatResponse.ts, logger.ts
└── app.ts
```

**React Native**

```
src/
├── screens/          ← HomeScreen.tsx, ProfileScreen.tsx
├── components/
│   ├── ui/
│   └── features/
├── navigation/       ← AppNavigator.tsx, AuthStack.tsx
├── hooks/
├── store/            ← context or zustand slices
├── services/         ← api.ts, authService.ts
├── utils/
└── constants/
```

---

### 3. Component Patterns

- One component per file — no exceptions
- Keep components under 150 lines — split if longer
- Props interface defined at top of file
- Default export for page/screen components, named export for UI components

```ts
// UserCard.tsx
interface UserCardProps {
  name: string
  email: string
  onPress?: () => void
}

export const UserCard = ({ name, email, onPress }: UserCardProps) => {
  return (...)
}
```

- No inline styles in React Native — use `StyleSheet.create()`
- No inline styles in Next.js — use Tailwind classes or CSS modules
- Avoid logic inside JSX — extract to a variable or function above the return

---

### 4. API & Backend Conventions

**Route naming**

```
GET    /api/users              ← list
GET    /api/users/:id          ← single
POST   /api/users              ← create
PATCH  /api/users/:id          ← partial update
DELETE /api/users/:id          ← delete
```

**Response shape — always consistent**

```ts
// Success
{ success: true, data: {...} }

// Error
{ success: false, error: "message here" }
```

**Controller pattern**

```ts
// Keep controllers thin — logic goes in services
export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.getById(req.params.id);
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: "Failed to fetch user" });
  }
};
```

- Validate request body in middleware before hitting the controller
- Never return raw DB errors to the client
- Use `async/await` — no `.then()` chaining
- All routes require explicit HTTP method — no catch-all handlers

---

### 5. General Formatting

- 2 space indentation
- Single quotes `'` for strings
- No semicolons (unless required by config)
- Trailing commas in objects and arrays
- Max line length: 100 chars
- Always use `const` — only use `let` if reassignment is needed, never `var`
- Explicit return types on all functions in TypeScript
