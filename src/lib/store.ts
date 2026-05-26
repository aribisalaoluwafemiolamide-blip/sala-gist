import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { sampleComments, samplePosts } from "@/lib/sampleData";

export interface StorePost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  featured: boolean;
  trending: boolean;
  published: boolean;
  publishedAt: string;
  views: number;
  readTime: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface StoreComment {
  _id: string;
  postId: string;
  name: string;
  email?: string;
  content: string;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoreSubscriber {
  _id: string;
  email: string;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface StoreAdmin {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteStore {
  posts: StorePost[];
  comments: StoreComment[];
  subscribers: StoreSubscriber[];
  admins: StoreAdmin[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site-data.json");
const defaultData: SiteStore = { posts: [], comments: [], subscribers: [], admins: [] };

let initialized: Promise<void> | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function nowIso() {
  return new Date().toISOString();
}

function createId() {
  return crypto.randomUUID();
}

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(defaultData, null, 2), "utf8");
  }
}

async function readRaw() {
  await ensureFile();
  const content = await fs.readFile(DATA_FILE, "utf8");
  try {
    return JSON.parse(content) as SiteStore;
  } catch {
    return { ...defaultData };
  }
}

async function writeRaw(data: SiteStore) {
  await ensureFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

async function initializeData() {
  const data = await readRaw();
  let changed = false;

  if (!Array.isArray(data.posts)) {
    data.posts = [];
    changed = true;
  }
  if (!Array.isArray(data.comments)) {
    data.comments = [];
    changed = true;
  }
  if (!Array.isArray(data.subscribers)) {
    data.subscribers = [];
    changed = true;
  }
  if (!Array.isArray(data.admins)) {
    data.admins = [];
    changed = true;
  }

  if (data.posts.length === 0) {
    const startDate = new Date();
    data.posts = samplePosts.map((post, index) => {
      const publishedAt = new Date(startDate);
      publishedAt.setDate(startDate.getDate() - index);
      const stamp = nowIso();
      return {
        _id: createId(),
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags,
        coverImage: post.coverImage,
        author: post.author,
        featured: post.featured,
        trending: post.trending,
        published: true,
        publishedAt: publishedAt.toISOString(),
        views: post.views,
        readTime: "3 min read",
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        keywords: post.keywords,
        createdAt: stamp,
        updatedAt: stamp
      };
    });
    changed = true;
  }

  if (data.comments.length === 0 && data.posts.length > 0) {
    const basePost = data.posts[0];
    const stamp = nowIso();
    data.comments = sampleComments.map((comment) => ({
      _id: createId(),
      postId: basePost._id,
      name: comment.name,
      email: "",
      content: comment.content,
      isApproved: true,
      createdAt: stamp,
      updatedAt: stamp
    }));
    changed = true;
  }

  if (data.admins.length === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@salaschoolgist.ng").toLowerCase();
    const name = process.env.ADMIN_NAME || "SalaSchool Admin";
    const password = process.env.ADMIN_PASSWORD || "Admin@12345";
    const passwordHash = await bcrypt.hash(password, 12);
    const stamp = nowIso();
    data.admins = [
      {
        _id: createId(),
        name,
        email,
        passwordHash,
        createdAt: stamp,
        updatedAt: stamp
      }
    ];
    changed = true;
  }

  if (changed) {
    await writeRaw(data);
  }
}

export async function ensureStoreInitialized() {
  if (!initialized) {
    initialized = initializeData();
  }
  await initialized;
}

export async function getStore() {
  await ensureStoreInitialized();
  return readRaw();
}

export async function updateStore(mutator: (store: SiteStore) => void | Promise<void>) {
  await ensureStoreInitialized();

  writeQueue = writeQueue.then(async () => {
    const store = await readRaw();
    await mutator(store);
    await writeRaw(store);
  });

  await writeQueue;
}

export function sortPostsDescending(posts: StorePost[]) {
  return [...posts].sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}
