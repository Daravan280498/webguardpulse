import { Request, Response } from 'express';
import { analyzePageContent } from '../services/content.service';

export async function analyzeContent(req: Request, res: Response) {
  const { url } = req.body || {};

  if (!url || typeof url !== 'string' || !url.trim()) {
    res.status(400).json({ error: 'Please provide a valid URL to analyze.' });
    return;
  }

  try {
    const report = await analyzePageContent(url.trim());
    res.json({ report });
  } catch (err: any) {
    res.status(500).json({
      error: err?.message || 'Unable to analyze content for this URL.',
    });
  }
}