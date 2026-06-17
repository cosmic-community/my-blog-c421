# My Blog

![App Preview](https://imgix.cosmicjs.com/3da7b210-6a0f-11f1-8dfe-457508ece1b8-autopilot-photo-1526772662000-3f88f10405ff-1781674911645.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and responsive blog and creative portfolio built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse posts, explore categories, and discover authors—all powered by your existing Cosmic content structure.

## Features

- 📝 **Posts** — Full blog posts with featured images, rich content, tags, author, and category
- 👤 **Authors** — Dedicated author profiles with avatar, bio, email, and their posts
- 🏷️ **Categories** — Browse posts organized by category
- 🎨 **Modern Design** — Clean, responsive UI with Tailwind CSS and Inter font
- 🔍 **Smart Navigation** — Interlinked posts, authors, and categories
- ⚡ **Fast & SEO-Friendly** — Server Components, optimized imgix images, and dynamic metadata
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a32336acb5ebdc34732f4a8&clone_repository=6a323444cb5ebdc34732f4db)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) — Headless CMS ([docs](https://www.cosmicjs.com/docs))

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `authors`, `categories`, and `posts` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set the required environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`).

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with connected author and category data
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .depth(1)

// Fetch posts for a specific category by id
const { objects: categoryPosts } = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

This app reads content from three object types in your Cosmic bucket:

- **authors** — `name`, `bio`, `avatar`, `email`
- **categories** — `name`, `description`
- **posts** — `title`, `content`, `featured_image`, `tags`, `author`, `category`

Connected objects (author, category) are resolved with the `depth` parameter, giving you full nested data in a single query. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add the environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy 🚀

### Netlify

1. Connect your repository to [Netlify](https://www.netlify.com)
2. Set the build command to `bun run build`
3. Add the environment variables in the Netlify dashboard
4. Deploy

<!-- README_END -->