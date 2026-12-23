# data/

Static content files. **Edit here first** when updating portfolio content.

| File             | What it holds                                      |
|------------------|----------------------------------------------------|
| `projects.js`    | Array of all projects (title, tags, description…)  |
| `experiences.js` | Work experience entries                            |
| `about.js`       | Bio paragraphs, skills list, community items       |

## Why static files?
These serve as the **fallback** when the backend isn't running and as the
**seed reference** that matches the DB table shapes. Update here first;
wire up API calls via `useFetch` once the backend is deployed.
