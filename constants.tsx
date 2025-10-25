
import React from 'react';
import type { Section } from './types';
import { BrickIcon, PuzzleIcon, ChartIcon, BrainIcon, FunnelIcon, CogIcon, UsersIcon, CheckCircleIcon, RocketIcon } from './components/icons';

export const initialChecklistData: Section[] = [
  {
    id: 's1',
    title: '1. Website & Funnel',
    icon: <BrickIcon />,
    tasks: [
      { id: 't1-1', text: 'Hero section looks great on mobile — CTA visible above the fold.', completed: false },
      { id: 't1-2', text: '“BOOK FREE 15-MIN DEMO CALL” links correctly to Calendly.', completed: false },
      { id: 't1-3', text: 'Calendly redirect/confirmation page works (no broken links).', completed: false },
      { id: 't1-4', text: 'Add short reassurance under CTA: “No obligations — see how AI books jobs for you.”', completed: false },
      { id: 't1-5', text: 'Page loads in < 3 seconds on mobile (test via PageSpeed Insights).', completed: false },
      { id: 't1-6', text: 'Favicon, meta description, and OG preview image added for clean share look.', completed: false },
      { id: 't1-7', text: 'Optional: “sticky” CTA button on mobile for constant visibility.', completed: false },
    ],
  },
  {
    id: 's2',
    title: '2. Tracking & Analytics',
    icon: <PuzzleIcon />,
    tasks: [
      { id: 't2-1', text: 'Meta Pixel installed in <head>.', completed: false },
      { id: 't2-2', text: 'Pixel verified in Meta Events Manager.', completed: false },
      { id: 't2-3', text: 'Events configured: ViewContent, Lead, Schedule.', completed: false },
      { id: 't2-4', text: 'Test pixel firing using Meta Pixel Helper (Chrome extension).', completed: false },
      { id: 't2-5', text: 'Conversion objective = Leads (Schedule event) in Ads Manager.', completed: false },
    ],
  },
  {
    id: 's3',
    title: '3. Offer & Messaging',
    icon: <BrainIcon />,
    tasks: [
      { id: 't3-1', text: 'Headline communicates pain + solution clearly.', completed: false },
      { id: 't3-2', text: '$397/mo founding offer visible and consistent in ads + page.', completed: false },
      { id: 't3-3', text: 'Urgency badge “First 10 customers only” positioned near pricing.', completed: false },
      { id: 't3-4', text: 'Testimonials and social proof shown (at least 2 on page).', completed: false },
      { id: 't3-5', text: 'Add one quick-trust line: “No contracts • Cancel anytime.”', completed: false },
    ],
  },
  {
    id: 's4',
    title: '4. Funnel Flow',
    icon: <FunnelIcon />,
    tasks: [
        { id: 't4-1', text: 'Test full flow end-to-end on both desktop + mobile.', completed: false },
        { id: 't4-2', text: 'Ad clicks lead to keybot24.com.', completed: false },
        { id: 't4-3', text: 'CTA clicks lead to Calendly.', completed: false },
        { id: 't4-4', text: 'Booking completion triggers confirmation email and pixel fires.', completed: false },
        { id: 't4-5', text: 'Instant notification / Slack ping is received on booking.', completed: false },
    ],
  },
  {
    id: 's5',
    title: '5. Ads & Targeting',
    icon: <ChartIcon />,
    tasks: [
      { id: 't5-1', text: 'TOF Ad: "He’s locked out at 2 AM. You’re asleep. That’s $250 gone."', completed: false },
      { id: 't5-2', text: 'MOF Ad: Testimonial or short demo clip.', completed: false },
      { id: 't5-3', text: 'BOF Ad: Retarget visitors who clicked but didn’t book with urgency.', completed: false },
      { id: 't5-4', text: 'Budget Split implemented (e.g., 60% TOF, 25% MOF, 15% BOF).', completed: false },
    ],
  },
  {
    id: 's6',
    title: '6. Backend Automations',
    icon: <CogIcon />,
    tasks: [
      { id: 't6-1', text: 'Calendly sends confirmation email + reminder 2 hrs before.', completed: false },
      { id: 't6-2', text: 'Booking automatically pings Slack or Notion pipeline.', completed: false },
      { id: 't6-3', text: 'Follow-up email with replay link or case study after demo.', completed: false },
    ],
  },
  {
    id: 's7',
    title: '7. Retargeting Audiences',
    icon: <UsersIcon />,
    tasks: [
      { id: 't7-1', text: 'Create custom audience: “Website visitors (30 days)”', completed: false },
      { id: 't7-2', text: 'Create custom audience: “Lead event — clicked CTA”', completed: false },
      { id: 't7-3', text: 'Create custom audience: “Schedule event — booked demo”', completed: false },
      { id: 't7-4', text: 'Plan to create Lookalikes later once 100+ leads.', completed: false },
    ],
  },
  {
    id: 's8',
    title: '8. Final Tests',
    icon: <CheckCircleIcon />,
    tasks: [
      { id: 't8-1', text: 'Test the page on iPhone 14 / 15, Android, and desktop.', completed: false },
      { id: 't8-2', text: 'Check Calendly booking experience is frictionless.', completed: false },
      { id: 't8-3', text: 'Confirm all animations/images load smoothly.', completed: false },
      { id: 't8-4', text: 'Ensure no extra scroll or cut-off elements on mobile.', completed: false },
      { id: 't8-5', text: 'Preview share link on Facebook (image, title, description show clean).', completed: false },
    ],
  },
  {
    id: 's9',
    title: '9. Go-Live',
    icon: <RocketIcon />,
    tasks: [
      { id: 't9-1', text: 'Publish campaigns in Meta Ads Manager.', completed: false },
      { id: 't9-2', text: 'Double-check pixel events populate.', completed: false },
      { id: 't9-3', text: 'Monitor comments & messages from ads (reply fast).', completed: false },
      { id: 't9-4', text: 'Collect 5–10 demo calls → refine offer based on feedback.', completed: false },
    ],
  },
];
