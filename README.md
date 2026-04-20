# My Blog - Creative Portfolio

![App Preview](https://imgix.cosmicjs.com/e3c40e40-3c6b-11f1-8f4d-5d2765ec2dc7-autopilot-photo-1506126613408-eca07ce68773-1776656950360.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive blog platform built with Next.js 16 and Cosmic CMS, featuring posts, authors, and categories.

## Features
- 📝 Dynamic blog posts with rich content
- 👤 Author profile pages
- 🏷️ Category organization
- 🖼️ Optimized images with imgix
- 📱 Fully responsive design
- ⚡ Server-rendered for performance
- 🎨 Beautiful modern UI

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=69e5a1e566f0cad85675add2&clone_repository=69e5a2cf97e684c795762e5d)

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

## Technologies
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS SDK

## Getting Started

### Prerequisites
- Bun (or Node.js 18+)
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables (automatic via Cosmic)

4. Run the development server:
```bash
bun dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category
const posts = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application connects to your Cosmic bucket using the official SDK. Content types used:
- `posts` - Blog posts with featured images
- `authors` - Author profiles
- `categories` - Post categories

## Deployment Options

- **Vercel** (recommended for Next.js)
- **Netlify**
- Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`

<!-- README_END -->