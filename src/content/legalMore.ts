export const moreLegal: Record<string, { title: string; body: string }> = {
  cookies: { title: "Cookie Notice", body: `This template describes cookie use. Have it reviewed before launch.

## What we set
Sign-in cookies from our authentication provider. They keep you logged in and are removed or expire after you sign out.

## What we do not set
No advertising or cross-site tracking cookies, and no third-party analytics.

## Other sites
Payment pages are hosted by Stripe and follow Stripe's own cookie notice.

## Your choices
You can clear or block cookies in your browser. Blocking sign-in cookies means you cannot stay logged in.` },
  "acceptable-use": { title: "Acceptable Use Policy", body: `Template policy. Have it reviewed before launch.

## Lawful material only
Upload only conversations and data you have the right to process, with any consent participants must give.

## Do not
- Attempt to reach another workspace's data
- Probe, overload or disrupt the service
- Share API keys outside your organisation
- Use output to deceive, harass or discriminate
- Upload special categories of personal data unless you have a lawful basis and need to

## Enforcement
We may suspend access while we look into a suspected breach.` },
  "data-processing": { title: "Data Processing Summary", body: `A plain summary to start a data processing agreement from. It is not itself an agreement; have one drafted before launch.

## Roles
You decide what is uploaded and why. AfterCall processes it on your instructions.

## What is processed
Names, contact details, job titles and whatever is said in the conversations you supply.

## Sub-processors
- Supabase: database and authentication
- Google (Gemini API): generating text and transcribing audio
- Stripe: payments
- Hosting provider: running the application

## Safeguards
Workspace separation enforced in the database, encrypted connections and hashed API keys.

## Deletion
You can delete calls and deals yourself. Ask us to remove a whole workspace.` },
};
