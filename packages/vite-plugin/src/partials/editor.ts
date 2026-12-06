import fs from 'fs';
import path from 'path';
import {Plugin} from 'vite';
import {ProjectData} from '../plugins';

interface EditorPluginConfig {
  editor: string;
  projects: ProjectData[];
}

export function editorPlugin({editor, projects}: EditorPluginConfig): Plugin {
  const editorPath = path.dirname(require.resolve(editor));
  const editorFile = fs.readFileSync(path.resolve(editorPath, 'editor.html'));
  const htmlParts = editorFile
    .toString()
    .replace('{{style}}', `/@fs/${path.resolve(editorPath, 'style.css')}`)
    // Load Vite's client up front so the page still reloads when the
    // dependency optimizer re-runs on first start and aborts the module graph.
    .replace(
      '</head>',
      '<script type="module" src="/@vite/client"></script></head>',
    )
    .split('{{source}}');
  const createHtml = (src: string) => htmlParts[0] + src + htmlParts[1];
  const resolvedEditorId = '\0virtual:editor';

  const lookup = new Map<string, ProjectData>();
  for (const project of projects) {
    lookup.set(project.url, project);
  }

  return {
    name: 'motion-canvas:editor',

    async load(id) {
      const [, query] = id.split('?');

      if (id.startsWith(resolvedEditorId)) {
        if (projects.length === 1) {
          /* language=typescript */
          return `\
import {editor} from '${editor}';
import project from '${projects[0].filePath}?project';
editor(project);
`;
        }

        if (query) {
          const params = new URLSearchParams(query);
          const name = params.get('project');
          if (name && lookup.has(name)) {
            /* language=typescript */
            return `\
import {editor} from '${editor}';
import project from '${lookup.get(name)!.filePath}?project';
editor(project);
`;
          }
        }

        /* language=typescript */
        return `\
import {index} from '${editor}';
index(${JSON.stringify(projects)});
`;
      }
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url) {
          const url = new URL(req.url, `http://${req.headers.host}`);
          if (url.pathname === '/') {
            res.setHeader('Content-Type', 'text/html');
            res.end(createHtml('/@id/__x00__virtual:editor'));
            return;
          }

          const name = url.pathname.slice(1);
          if (name && lookup.has(name)) {
            res.setHeader('Content-Type', 'text/html');
            res.end(
              createHtml(
                `/@id/__x00__virtual:editor?project=${encodeURIComponent(
                  name,
                )}`,
              ),
            );
            return;
          }
        }

        next();
      });
    },
  };
}
