# ‘Plantinga for Dummies’ for Dummies

[Read the blog on GitHub Pages](https://willf.github.io/p4d4d/)

## Edit an existing entry

For your own [Introduction](introduction.md), replace the ellipsis below `# Introduction` with your writing. This page appears before the book title. Use `chapter: 0` in a reading note for Clark’s Introduction.

Open [the notes folder](_notes/p4d4d/) in your text editor. Each Markdown file is one entry. For example, [the-cosmological-argument.md](_notes/p4d4d/the-cosmological-argument.md) belongs to Chapter 1, § 2 of Kelly James Clark’s *Return to Reason*.

Edit the text below the second `---` and save. Keep the filename if you want the link to stay the same.

Eleventy rebuilds `_site/` from the source files. Any edits you make directly in `_site/` will disappear the next time it builds.

## Add an entry

1. Copy [template.md](template.md) into [`_notes/p4d4d/`](_notes/p4d4d/).
2. Give the copy a short filename using lowercase letters and hyphens. For example, `the-nature-of-proof.md` becomes `/notes/p4d4d/the-nature-of-proof/`.
3. Edit the lines between the dashes at the top of the file. Replace the sample text below them with your writing.
4. Save and [preview the blog](#preview-on-your-mac). Check the link under the chapter or section you chose.

Here’s a complete entry for Chapter 1, § 5, “The Nature of Proof.” You can paste it into a new Markdown file.

```markdown
---
book: p4d4d
chapter: 1
section: 5
title: "Who needs a proof?"
---

If you and I agree on the argument but disagree about one of its
premises, what have I proved to you?
```

### Choose where the entry appears

Keep `book: p4d4d` for *Return to Reason*. Use whole numbers for chapters and sections. The title becomes both the heading and the link in the contents.

| Where the note belongs | `chapter` | `section` |
| --- | --- | --- |
| Introduction to the book | `0` | Omit the line |
| Chapter 1 as a whole | `1` | Omit the line |
| Introduction within Chapter 1 | `1` | `1` |
| “Job’s Warning” in Chapter 2 | `2` | `6` |

The contents and previous/next links follow chapter and section order. Whole-chapter notes come first. Several entries can share a section. The ellipsis disappears once a chapter has an entry.

## Write in Markdown

Leave a blank line between paragraphs. Use `*italics*`, `**bold**`, and `## A subheading`. Start a quotation with `> `. To link to another entry, use its path as in this example.

```markdown
[The Cosmological Argument]({{ '/notes/p4d4d/the-cosmological-argument/' | url }})
```

Eleventy converts straight quotes and apostrophes to curly ones in Markdown prose and note titles. Type `...` for an ellipsis (…), `3--5` for a range (3–5), and `---` within a sentence for an em dash (—). For example, `"Clark's book..."` becomes “Clark’s book…” in the preview. Use backticks to keep punctuation literal in code.

### Poetry

For a line break in a stanza, end the line with two spaces. To preserve indentation and blank lines exactly, use this block.

```html
<pre class="poem">The page turns.
    In the margin
a question stays.</pre>
```

### Images

Save your image in [assets/images/](assets/images/). Replace the description and filename below. The `url` filter keeps the link working when the blog lives in a GitHub Pages subdirectory.

```markdown
![Pencil notes in the margin of page 12]({{ '/assets/images/page-12.jpg' | url }})
```

## Edit the rest of the blog

| To change | Edit |
| --- | --- |
| Blog title | [\_data/site.json](_data/site.json), under `title` |
| Homepage heading | [index.html](index.html) |
| About page | [about.md](about.md) |
| Book, part, chapter, and section headings | [\_data/books.yml](_data/books.yml), under `p4d4d` |
| Fonts, colors, and spacing | [assets/style.css](assets/style.css) |
| Header, footer, and light/dark button | [\_layouts/default.html](_layouts/default.html) |

Chapter and section numbers come from the order of the lists in `_data/books.yml`. If you insert a chapter or section in the middle, update the numbers in the affected notes too.

## Preview on your Mac

With [Node.js 24](https://nodejs.org/) installed, open Terminal in the project folder. Run `npm ci` the first time and whenever `package-lock.json` changes. Then start the preview.

```sh
npm start
```

Open [the contents page](http://127.0.0.1:4047/). Eleventy rebuilds when you save a note. Press Control-C in Terminal to stop the preview. To build the site without starting a server, run `npm run build`.

## Publish when ready

1. Create an empty GitHub repository, for example `willf/p4d4d`. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
2. Review the files with `git status`. A public repository exposes all tracked files, including drafts.
3. For the example repository, run these commands from the project folder.

```sh
git add .
git commit -m "Start the reading journal"
git remote add origin https://github.com/willf/p4d4d.git
git push -u origin main
```

[The Pages workflow](.github/workflows/pages.yml) builds and deploys `_site/` on each push to `main`. It reads the public address and repository path from GitHub Pages. Check the **Actions** tab for the deployment link.

For subsequent entries, commit the new Markdown and any images, then push to `main`. To override the opening paragraph in a note’s social preview, add a `description` line alongside its title.
