# XStudentForm

React + Vite student registration form with inline validation.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Inputs: `name`, `username`, `college`, `email`, `password`, `address`.
- Rules (`src/utils/validate.js`), checked when Register is clicked:
  - Name, College, Address are required ("Name is required", "College is required", "Address is required").
  - Username must be lowercase only.
  - Email must be a valid address.
  - Password must be at least 8 characters.
- Each error shows under its field and disappears as soon as the field becomes valid.
- The form is only submitted when every field passes.

## Deploy (Vercel)

```bash
npx vercel --prod
```
