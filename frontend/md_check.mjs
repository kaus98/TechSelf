import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { readFileSync } from 'node:fs'
const text = readFileSync(process.argv[2], 'utf8')
const body = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
const html = renderToStaticMarkup(React.createElement(ReactMarkdown, { remarkPlugins: [remarkGfm] }, body))
const empties = (html.match(/<(p|li)>(\s|<br\/?>)*<\/\1>/g) || []).length
const placeholders = (html.match(/Loading\.\.\./g) || []).length
const emptyLi = (html.match(/<li>\s*<\/li>/g) || []).length
console.log(JSON.stringify({ file: process.argv[2].split(/[\/]/).pop(), chars: body.length, emptyBlocks: empties, emptyLi, placeholders, paragraphs: (html.match(/<p>/g)||[]).length, imgs: (html.match(/<img/g)||[]).length }))
