import { error } from '@sveltejs/kit';
import { allSubjects, getSubject } from '$lib/content/index';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
  allSubjects.map((s) => ({ subject: s.slug }));

export const load: PageLoad = ({ params }) => {
  const subject = getSubject(params.subject);
  if (!subject) {
    throw error(404, `Subject "${params.subject}" not found`);
  }
  return { subject };
};
