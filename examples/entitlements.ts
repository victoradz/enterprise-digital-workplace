// Fictional, independently written example. Navigation is not authorisation.
export interface Resource {
  id: string;
  label: string;
  requiredGroups: readonly string[];
}
export async function visibleResources(
  resources: readonly Resource[],
  memberships: ReadonlySet<string> | null,
  canRead: (id: string) => Promise<boolean>
): Promise<Resource[]> {
  if (!memberships) return [];
  const checked = await Promise.all(resources.map(async resource => {
    if (!resource.requiredGroups.some(group => memberships.has(group))) return null;
    try { return await canRead(resource.id) === true ? resource : null; }
    catch { return null; }
  }));
  return checked.filter((item): item is Resource => item !== null);
}
