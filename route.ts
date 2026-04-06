import { NextResponse } from 'next/server';

const DARK_NODES = {
  'npm': 'https://www.npmjs.com/package/cairovolt-router-power-calc',
  'zenodo': 'https://zenodo.org/record/YOUR_RECORD_ID', // Placeholder, user needs to update
  'chrome': 'https://chrome.google.com/webstore/detail/cairovolt/xxx' // Placeholder, user needs to update
};

export async function GET(req: Request, { params }: { params: { target: string } }) {
  const targetUrl = DARK_NODES[params.target as keyof typeof DARK_NODES];
  if (!targetUrl) return NextResponse.json({ message: 'Not Found' }, { status: 404 });
  return NextResponse.redirect(targetUrl, 301);
}
