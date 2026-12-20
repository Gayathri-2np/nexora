import crypto from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type {
  ContactRecord,
  ContactSubmissionInput,
  InquiryStatus,
  QuoteRecord,
  QuoteSubmissionInput,
} from "@/lib/inquiries";
import { INQUIRY_STATUSES } from "@/lib/inquiries";

interface StorageSchema {
  contacts: ContactRecord[];
  quotes: QuoteRecord[];
}

export interface ListOptions {
  status?: string | null;
  search?: string | null;
  limit?: number;
  offset?: number;
}

export type StorageMode = "file" | "memory";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");

const EMPTY_STORE: StorageSchema = {
  contacts: [],
  quotes: [],
};

let memoryStore: StorageSchema = { contacts: [], quotes: [] };
let activeStorageMode: StorageMode = "file";
let writeChain: Promise<void> = Promise.resolve();

function generateReferenceCode(prefix: "NX-C" | "NX-Q"): string {
  const token = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${token}`;
}

function cloneStore(store: StorageSchema): StorageSchema {
  return {
    contacts: store.contacts.map((item) => ({ ...item })),
    quotes: store.quotes.map((item) => ({
      ...item,
      features: [...item.features],
    })),
  };
}

async function readStore(): Promise<StorageSchema> {
  if (activeStorageMode === "memory") {
    return cloneStore(memoryStore);
  }

  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<StorageSchema>;
    return {
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
    };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return { contacts: [], quotes: [] };
    }
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      activeStorageMode = "memory";
      return cloneStore(memoryStore);
    }
    console.error("[nexora-storage] Failed to read store, resetting empty:", err);
    return cloneStore(EMPTY_STORE);
  }
}

async function persistStore(store: StorageSchema): Promise<void> {
  if (activeStorageMode === "memory") {
    memoryStore = cloneStore(store);
    return;
  }

  try {
    await mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${DATA_FILE}.${crypto.randomUUID()}.tmp`;
    await writeFile(tmpFile, JSON.stringify(store, null, 2), "utf8");
    await rename(tmpFile, DATA_FILE);
    memoryStore = cloneStore(store);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      console.warn(
        "[nexora-storage] Read-only filesystem detected; falling back to in-memory store."
      );
      activeStorageMode = "memory";
      memoryStore = cloneStore(store);
      return;
    }
    throw err;
  }
}

function withWriteLock<T>(operation: () => Promise<T>): Promise<T> {
  const result = writeChain.then(operation, operation);
  writeChain = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

export function getStorageMode(): StorageMode {
  return activeStorageMode;
}

function filterItems<
  T extends {
    status: InquiryStatus;
    fullName: string;
    email: string;
    companyName: string;
    serviceRequired: string;
    referenceCode: string;
  },
>(items: T[], options: ListOptions = {}) {
  const statusFilter = options.status?.trim().toLowerCase();
  const searchFilter = options.search?.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (
      statusFilter &&
      INQUIRY_STATUSES.includes(statusFilter as InquiryStatus) &&
      item.status !== statusFilter
    ) {
      return false;
    }
    if (searchFilter) {
      const haystack = [
        item.referenceCode,
        item.fullName,
        item.email,
        item.companyName,
        item.serviceRequired,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchFilter);
    }
    return true;
  });

  const safeLimit = Math.min(Math.max(Number(options.limit) || 50, 1), 200);
  const safeOffset = Math.max(Number(options.offset) || 0, 0);

  return {
    items: filtered.slice(safeOffset, safeOffset + safeLimit),
    total: filtered.length,
    limit: safeLimit,
    offset: safeOffset,
  };
}

function countByStatus<T extends { status: InquiryStatus }>(items: T[]) {
  return {
    total: items.length,
    new: items.filter((i) => i.status === "new").length,
    in_review: items.filter((i) => i.status === "in_review").length,
    quoted: items.filter((i) => i.status === "quoted").length,
    closed: items.filter((i) => i.status === "closed").length,
  };
}

export async function createContact(
  input: ContactSubmissionInput
): Promise<ContactRecord> {
  return withWriteLock(async () => {
    const store = await readStore();
    const now = new Date().toISOString();
    const record: ContactRecord = {
      id: crypto.randomUUID(),
      referenceCode: generateReferenceCode("NX-C"),
      type: "contact",
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      companyName: input.companyName,
      serviceRequired: input.serviceRequired,
      projectBudget: input.projectBudget,
      projectDescription: input.projectDescription,
      status: "new",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };
    store.contacts.unshift(record);
    await persistStore(store);
    return record;
  });
}

export async function listContacts(options?: ListOptions) {
  const store = await readStore();
  return {
    ...filterItems(store.contacts, options),
    summary: countByStatus(store.contacts),
  };
}

export async function getContactByIdOrRef(
  idOrRef: string
): Promise<ContactRecord | null> {
  const target = idOrRef.trim().toLowerCase();
  const store = await readStore();
  return (
    store.contacts.find(
      (item) =>
        item.id.toLowerCase() === target ||
        item.referenceCode.toLowerCase() === target
    ) ?? null
  );
}

export async function updateContact(
  idOrRef: string,
  patch: { status?: InquiryStatus; notes?: string }
): Promise<ContactRecord | null> {
  return withWriteLock(async () => {
    const target = idOrRef.trim().toLowerCase();
    const store = await readStore();
    const index = store.contacts.findIndex(
      (item) =>
        item.id.toLowerCase() === target ||
        item.referenceCode.toLowerCase() === target
    );
    if (index === -1) return null;

    const current = store.contacts[index];
    const updated: ContactRecord = {
      ...current,
      status: patch.status ?? current.status,
      notes: patch.notes ?? current.notes,
      updatedAt: new Date().toISOString(),
    };
    store.contacts[index] = updated;
    await persistStore(store);
    return updated;
  });
}

export async function deleteContact(idOrRef: string): Promise<boolean> {
  return withWriteLock(async () => {
    const target = idOrRef.trim().toLowerCase();
    const store = await readStore();
    const next = store.contacts.filter(
      (item) =>
        item.id.toLowerCase() !== target &&
        item.referenceCode.toLowerCase() !== target
    );
    if (next.length === store.contacts.length) return false;
    store.contacts = next;
    await persistStore(store);
    return true;
  });
}

export async function createQuote(
  input: QuoteSubmissionInput
): Promise<QuoteRecord> {
  return withWriteLock(async () => {
    const store = await readStore();
    const now = new Date().toISOString();
    const record: QuoteRecord = {
      id: crypto.randomUUID(),
      referenceCode: generateReferenceCode("NX-Q"),
      type: "quote",
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      companyName: input.companyName,
      serviceRequired: input.serviceRequired,
      projectType: input.projectType,
      projectBudget: input.projectBudget,
      timeline: input.timeline,
      features: input.features,
      referenceUrl: input.referenceUrl,
      preferredContactMethod: input.preferredContactMethod,
      projectDescription: input.projectDescription,
      status: "new",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };
    store.quotes.unshift(record);
    await persistStore(store);
    return record;
  });
}

export async function listQuotes(options?: ListOptions) {
  const store = await readStore();
  return {
    ...filterItems(store.quotes, options),
    summary: countByStatus(store.quotes),
  };
}

export async function getQuoteByIdOrRef(
  idOrRef: string
): Promise<QuoteRecord | null> {
  const target = idOrRef.trim().toLowerCase();
  const store = await readStore();
  return (
    store.quotes.find(
      (item) =>
        item.id.toLowerCase() === target ||
        item.referenceCode.toLowerCase() === target
    ) ?? null
  );
}

export async function updateQuote(
  idOrRef: string,
  patch: { status?: InquiryStatus; notes?: string }
): Promise<QuoteRecord | null> {
  return withWriteLock(async () => {
    const target = idOrRef.trim().toLowerCase();
    const store = await readStore();
    const index = store.quotes.findIndex(
      (item) =>
        item.id.toLowerCase() === target ||
        item.referenceCode.toLowerCase() === target
    );
    if (index === -1) return null;

    const current = store.quotes[index];
    const updated: QuoteRecord = {
      ...current,
      status: patch.status ?? current.status,
      notes: patch.notes ?? current.notes,
      updatedAt: new Date().toISOString(),
    };
    store.quotes[index] = updated;
    await persistStore(store);
    return updated;
  });
}

export async function deleteQuote(idOrRef: string): Promise<boolean> {
  return withWriteLock(async () => {
    const target = idOrRef.trim().toLowerCase();
    const store = await readStore();
    const next = store.quotes.filter(
      (item) =>
        item.id.toLowerCase() !== target &&
        item.referenceCode.toLowerCase() !== target
    );
    if (next.length === store.quotes.length) return false;
    store.quotes = next;
    await persistStore(store);
    return true;
  });
}

export async function getSubmissionsSummary() {
  const store = await readStore();
  return {
    contacts: countByStatus(store.contacts),
    quotes: countByStatus(store.quotes),
    total: store.contacts.length + store.quotes.length,
    storageMode: activeStorageMode,
  };
}

export async function lookupInquiryStatus(
  referenceCode: string,
  email: string
) {
  const ref = referenceCode.trim().toLowerCase();
  const normalizedEmail = email.trim().toLowerCase();
  const store = await readStore();

  const quote = store.quotes.find(
    (item) =>
      item.referenceCode.toLowerCase() === ref &&
      item.email.toLowerCase() === normalizedEmail
  );
  if (quote) {
    return {
      referenceCode: quote.referenceCode,
      type: quote.type,
      status: quote.status,
      serviceRequired: quote.serviceRequired,
      projectType: quote.projectType,
      projectBudget: quote.projectBudget,
      timeline: quote.timeline,
      createdAt: quote.createdAt,
      updatedAt: quote.updatedAt,
    };
  }

  const contact = store.contacts.find(
    (item) =>
      item.referenceCode.toLowerCase() === ref &&
      item.email.toLowerCase() === normalizedEmail
  );
  if (contact) {
    return {
      referenceCode: contact.referenceCode,
      type: contact.type,
      status: contact.status,
      serviceRequired: contact.serviceRequired,
      projectBudget: contact.projectBudget,
      createdAt: contact.createdAt,
      updatedAt: contact.updatedAt,
    };
  }

  return null;
}
