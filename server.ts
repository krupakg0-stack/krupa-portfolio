import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface PublicMessage {
  id: string;
  name: string;
  maskedEmail: string;
  subject: string;
  message: string;
  createdAt: string;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const MESSAGES_FILE = path.resolve(DATA_DIR, 'messages.json');
const MAX_MESSAGES = 200;

function ensureStorageReady(): void {
  if (!MESSAGES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, '[]', 'utf8');
  }
}

function maskEmail(email: string): string {
  const atIndex = email.indexOf('@');
  if (atIndex <= 0) return '***';
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

function readStoredMessages(): StoredMessage[] {
  ensureStorageReady();
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredMessage =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.email === 'string' &&
        typeof item.subject === 'string' &&
        typeof item.message === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

function writeStoredMessages(messages: StoredMessage[]): void {
  ensureStorageReady();
  const bounded = messages.slice(0, MAX_MESSAGES);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(bounded, null, 2), 'utf8');
}

function toPublicMessage(item: StoredMessage): PublicMessage {
  return {
    id: item.id,
    name: item.name,
    maskedEmail: maskEmail(item.email),
    subject: item.subject,
    message: item.message,
    createdAt: item.createdAt,
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/messages', (_req: Request, res: Response) => {
    try {
      const messages = readStoredMessages().map(toPublicMessage);
      res.status(200).json({ messages });
    } catch {
      res.status(500).json({ error: 'Unable to load messages right now.' });
    }
  });

  app.post('/api/messages', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 80) {
      res.status(400).json({ error: 'Name must be between 2 and 80 characters.' });
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email) || email.length > 120) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 3 || subject.length > 140) {
      res.status(400).json({ error: 'Subject must be between 3 and 140 characters.' });
      return;
    }
    if (message.length < 10 || message.length > 2000) {
      res.status(400).json({ error: 'Message must be between 10 and 2000 characters.' });
      return;
    }

    const newRecord: StoredMessage = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = readStoredMessages();
      const updated = [newRecord, ...existing];
      writeStoredMessages(updated);
      res.status(201).json({
        message: toPublicMessage(newRecord),
        messages: updated.map(toPublicMessage),
      });
    } catch {
      res.status(500).json({ error: 'Failed to save your message.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
