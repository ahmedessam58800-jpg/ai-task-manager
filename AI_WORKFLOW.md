# AI-Assisted React Development Workflow

## Project

AI Task Manager built with React and Vite.

## Prompt 1: Initial Build

> Build a small React task management application in this project.
>
> Requirements:
> - Use React functional components and hooks.
> - Let users add a new task.
> - Do not allow empty tasks.
> - Let users mark tasks as completed.
> - Let users delete tasks.
> - Add filters for All, Active, and Completed tasks.
> - Show the number of remaining active tasks.
> - Save tasks in localStorage so they remain after refreshing the page.
> - Use semantic and accessible HTML with clear labels and keyboard-friendly buttons.
> - Make the design clean and responsive.
> - Do not install any external libraries.
> - Reuse the existing Vite React project.
> - Replace the default starter content.
> - After finishing, summarize the files you changed.

## Prompt 2: Code Review

> Review the React task manager code for bugs, accessibility issues, and unnecessary complexity.
>
> Do not change any files yet.
>
> Give me:
> 1. Three specific observations.
> 2. One improvement you recommend applying.
> 3. A brief explanation of why that improvement matters.

## Prompt 3: Improvement

> Validate and normalize tasks when loading them from localStorage.
>
> Accept only an array of objects containing:
> - a non-empty string id
> - a non-empty string text
> - a boolean completed value
>
> Ignore invalid entries and fall back to an empty array if the stored value is invalid.
>
> Do not make unrelated changes. After the fix, run npm run lint and report the result.

## How AI Helped

Cursor generated the initial React task manager, including task creation, completion, deletion, filters, active task count, responsive styling, and localStorage persistence.

It also reviewed the generated code and identified a potential problem with invalid or corrupted localStorage data.

## Manual Testing and Review

I manually tested the following:

- Adding a new task.
- Preventing empty tasks.
- Marking a task as completed.
- Filtering tasks.
- Refreshing the page to confirm localStorage persistence.
- Confirming that the application remained responsive and usable.

## Improvements and Corrections

The main correction was validating data loaded from localStorage. The first generated version assumed that stored data was always valid.

The improved version checks that every task has:

- A valid non-empty ID.
- Valid non-empty text.
- A boolean completed value.

Invalid stored entries are ignored, and invalid storage data falls back to an empty task list.

The final lint check completed successfully with no errors or warnings.