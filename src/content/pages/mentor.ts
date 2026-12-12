import type { PageContent } from '../types';

// Step 1 stub: only the first section's headline, so the shell and transitions can be tested.
// Sections are built in step 3 from the V5 copy.
export const page: PageContent = {
  title: 'Få en mentor',
  sections: [
    { type: 'S1', code: 'M1', background: 'forest', slots: { h1: 'Forbind din AI. Og få en mentor, der kender din have bedre end du gør.' } },
  ],
};
