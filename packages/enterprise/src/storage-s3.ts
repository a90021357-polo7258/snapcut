/**
 * AGPL-3.0 stub for S3 storage module.
 *
 * S3 object storage is not included in this AGPL-3.0 distribution.
 * Every exported function throws an unsupported error.
 */

import type { Readable } from "node:stream";

export interface S3Config {
  bucket: string;
  region: string;
  endpoint?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
  forcePathStyle: boolean;
  prefix: string;
}

export interface GenericObjectInfo {
  key: string;
  size: number;
  mtimeMs: number;
}

const UNSUPPORTED_MESSAGE =
  "S3 storage is not supported in this AGPL-3.0 distribution. Use local filesystem storage instead.";

export function configureS3(_opts: S3Config): void {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function checkConnection(): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function putObject(_storedName: string, _buffer: Buffer): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function getObject(_storedName: string): Promise<Buffer> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function getObjectStream(_storedName: string): Promise<Readable> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function deleteObject(_storedName: string): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function getThumbnail(_storedName: string): Promise<Buffer | null> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function putThumbnail(_storedName: string, _buffer: Buffer): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function deleteThumbnail(_storedName: string): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function putGenericObject(_key: string, _data: Buffer): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function putGenericObjectStream(
  _key: string,
  _stream: Readable | AsyncIterable<Buffer>,
  _contentType?: string,
): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function getGenericObjectStream(
  _key: string,
  _range?: { start: number; end?: number },
): Promise<Readable> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function getGenericObjectSize(_key: string): Promise<number> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function deleteGenericObject(_key: string): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function deleteGenericPrefix(_prefix: string): Promise<void> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function listGenericObjects(_prefix: string): Promise<GenericObjectInfo[]> {
  throw new Error(UNSUPPORTED_MESSAGE);
}

export async function listGenericJobDirs(_prefix: string): Promise<GenericObjectInfo[]> {
  throw new Error(UNSUPPORTED_MESSAGE);
}
