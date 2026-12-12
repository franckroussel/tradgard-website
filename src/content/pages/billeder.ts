import type { PageContent } from '../types';

// Step 1 stub: only the first section's headline, so the shell and transitions can be tested.
// Sections are built in step 3 from the V5 copy.
export const page: PageContent = {
  title: 'Billeder',
  sections: [
    { type: 'S1', code: 'B1 hero', background: 'paper', slots: { h1: 'Haver og billeder har hørt sammen i århundreder' } },
  ],
};
