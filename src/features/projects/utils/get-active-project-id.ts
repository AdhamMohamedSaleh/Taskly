const PROJECT_SECTION =
  /^(epics|tasks|members|edit)$/;

export function getActiveProjectId(pathname: string): string | null {
  const segments = pathname.split('/').filter(Boolean);

  if (segments[0] !== 'project' || segments.length < 3) {
    return null;
  }

  const projectId = segments[1];
  const section = segments[2];

  if (!projectId || !PROJECT_SECTION.test(section)) {
    return null;
  }

  return projectId;
}

export function isActiveProjectRoute(pathname: string): boolean {
  return getActiveProjectId(pathname) !== null;
}