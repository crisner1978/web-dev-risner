/**
 * Blog Component Stories
 *
 * Demo stories for the Blog list component
 */

import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'
import { Blog } from './Blog'
import type { BlogPageType } from './types'
import { WithDarkmode } from './utils/with-darkmode'

// Mock MDX component
const MockMDX = () => <div>Blog post content</div>

const mockPages: BlogPageType[] = [
  {
    url: '/blog/getting-started',
    slugs: ['getting-started'],
    data: {
      title: 'Getting Started with MDXUI',
      description: 'Learn how to use MDXUI components in your project',
      date: '2024-01-15',
      tags: ['tutorial', 'getting-started'],
      author: 'John Doe',
      body: MockMDX,
    },
  },
  {
    url: '/blog/best-practices',
    slugs: ['best-practices'],
    data: {
      title: 'Best Practices for Semantic Components',
      description: 'Tips and tricks for building semantic UIs',
      date: '2024-01-10',
      tags: ['best-practices', 'semantic'],
      author: 'Jane Smith',
      body: MockMDX,
    },
  },
  {
    url: '/blog/case-study',
    slugs: ['case-study'],
    data: {
      title: 'Case Study: Building a Blog',
      description: 'How we built a blog using MDXUI components',
      date: '2024-01-05',
      tags: ['case-study', 'blog'],
      author: 'Team MDXUI',
      body: MockMDX,
    },
  },
]

const meta: Meta<typeof Blog> = {
  title: 'Blog/Blog',
  component: Blog,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Blog>

export const Default: Story = {
  args: {
    hostname: 'example.com',
    pages: mockPages,
    tag: 'All',
  },
  render: (args) => {
    return (
      <WithDarkmode>
        <Blog {...args} />
      </WithDarkmode>
    )
  },
}

export const FilteredByTag: Story = {
  args: {
    hostname: 'example.com',
    pages: mockPages,
    tag: 'tutorial',
  },
}

export const Empty: Story = {
  args: {
    hostname: 'example.com',
    pages: [],
    tag: 'All',
  },
}

export const ManyPosts: Story = {
  args: {
    hostname: 'example.com',
    pages: [
      ...mockPages,
      ...mockPages.map((p, i) => ({
        ...p,
        url: `${p.url}-${i}`,
        slugs: [`${p.slugs[0]}-${i}`],
        data: {
          ...p.data,
          title: `${p.data.title} ${i + 1}`,
        },
      })),
    ],
    tag: 'All',
  },
}
