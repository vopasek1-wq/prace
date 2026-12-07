"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const path = require("node:path");

test("firemní verze (firma/index.html) odpovídá aktuálnímu index.html", () => {
  // --check skončí chybou, když někdo upravil index.html a nespustil make-firma.js
  execFileSync(process.execPath, [path.join(__dirname, "..", "make-firma.js"), "--check"], { stdio: "pipe" });
});
