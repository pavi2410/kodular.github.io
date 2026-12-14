/** Site base path, root-relative, always ends with '/' (e.g. '/' or
    '/absproxy/4323/'). Use as `${B}path`. Lets the site run behind a
    path-prefix proxy (e.g. code-server /absproxy/<port>). */
const raw = import.meta.env.BASE_URL || "/";
export const B = raw.endsWith("/") ? raw : raw + "/";
