import type { PageContent } from '../types';

// Step 1 stub: only the first section's headline, so the shell and transitions can be tested.
// Sections are built in step 3 from the V5 copy.
export const page: PageContent = {
  title: 'Højdepunkter',
  sections: [
    { type: 'S1', code: 'H1', background: 'mint', slots: { h1: 'Din personlige havementor.' } },
  ],
};
