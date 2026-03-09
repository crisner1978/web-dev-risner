/**
 * BlogPost Component Stories
 *
 * Demo stories for the BlogPost detail component
 */

import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlogPost } from './BlogPost'
import type { BlogPageType } from './types'
import { WithDarkmode } from './utils/with-darkmode'

// Mock MDX component with content
const MockMDX = () => (
  <div>
    <h2 id="introduction">Introduction</h2>
    <p>This is a sample blog post introduction.</p>

    <h2 id="main-content">Main Content</h2>
    <p>Here's the main content of the blog post.</p>

    <h2 id="conclusion">Conclusion</h2>
    <p>And here's the conclusion.</p>
  </div>
)

const mockPage: BlogPageType = {
  url: '/blog/getting-started',
  slugs: ['getting-started'],
  data: {
    title: 'Getting Started with MDXUI',
    description: 'Learn how to use MDXUI components in your project. This comprehensive guide covers everything you need to know.',
    date: '2024-01-15',
    tags: ['tutorial', 'getting-started', 'semantic'],
    author: 'John Doe',
    position: 'Senior Developer',
    body: MockMDX,
  },
}

const mockPages: BlogPageType[] = [
  mockPage,
  {
    url: '/blog/best-practices',
    slugs: ['best-practices'],
    data: {
      title: 'Best Practices',
      description: 'Tips and tricks',
      date: '2024-01-10',
      tags: ['best-practices'],
      author: 'Jane Smith',
      body: MockMDX,
    },
  },
]

const meta: Meta<typeof BlogPost> = {
  title: 'Blog/BlogPost',
  component: BlogPost,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof BlogPost>

export const Default: Story = {
  args: {
    hostname: 'example.com',
    page: mockPage,
    slug: 'getting-started',
    pages: mockPages,
  },
  render: (args) => {
    return (
      <WithDarkmode>
        <nav className="h-16 py-px">
          <span>Blog</span>
        </nav>
        <BlogPost {...args} />
      </WithDarkmode>
    )
  },
}

export const LongContent: Story = {
  args: {
    hostname: 'example.com',
    page: {
      ...mockPage,
      data: {
        ...mockPage.data,
        body: () => (
          <div>
            {Array.from({ length: 20 }).map((_, i) => (
              /* biome-ignore lint/suspicious/noArrayIndexKey: Demo data, index is fine */
              <div key={`section-${i}`}>
                <h2 id={`section-${i}`}>Section {i + 1}</h2>
                <p>Content for section {i + 1}. This demonstrates how the table of contents works with longer content.</p>
              </div>
            ))}
          </div>
        ),
      },
    },
    slug: 'getting-started',
    pages: mockPages,
  },
}

export const NoTags: Story = {
  args: {
    hostname: 'example.com',
    page: {
      ...mockPage,
      data: {
        ...mockPage.data,
        tags: undefined,
      },
    },
    slug: 'getting-started',
    pages: mockPages,
  },
}
