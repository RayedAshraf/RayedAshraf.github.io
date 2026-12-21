# Ashraf Mahmud Rayed — academic website

Personal academic website of **Ashraf Mahmud Rayed**, Graduate Research Assistant in the High-Performance Computing Laboratory, The University of Toledo.

🔗 **Live site:** https://rayedashraf.github.io

## Pages
| File | Page |
|---|---|
| `index.html` | Home: bio, research interests, current & upcoming work, news, selected publications, featured videos |
| `research.html` | Current, upcoming and past research |
| `publications.html` | All publications (filter by type), with DOI and video links |
| `videos.html` | Videos from the Mecha Troidal YouTube channel |
| `cv.html` | Positions, teaching, education, awards, skills |
| `contact.html` | Email and profile links |

Plain HTML, CSS and JavaScript. No build step: edit a page and push, and GitHub Pages updates in about a minute.

## How to add things
- **New paper:** in `publications.html`, copy an existing `<li class="pub">` line, paste it under the right year, and change the title, venue and link.
- **New video:** copy a `<div class="video-card">` block in `videos.html` and replace the video ID (the part after `v=` in the YouTube link) in both places.
- **News:** add an `<li>` at the top of the News list in `index.html`.
