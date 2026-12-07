# Hach Coding Challenge: Coordinate Decoder

Decodes a hidden message from a table of UTF-8 block characters by placing each symbol at its (x, y) coordinate on a grid and printing the result to the console.

## Hidden Message

**WATER**

## Console Output

<img width="305" height="210" alt="Screenshot 2026-12-06 215809" src="https://github.com/user-attachments/assets/1a2326cd-6d37-4c11-a361-74b3f8f3af51" />

## How It Works

The five letters are pixel art built from three UTF-8 block characters. The full block (█) and dark shade (▓) form the letter shapes, the medium shade (▒) fills the background, and spaces separate each letter group.

## Setup

npm install

## Run

npm run decode

## Test

npm test

## Approach

The grid is stored in a Map keyed by coordinate strings like "x,y" which gives O(1) lookups. Grid dimensions are calculated from the data itself so nothing is hardcoded.

The source table has about 10 scattered entries at the top that share coordinates with the organized entries below. The first occurrence of each coordinate is kept and any later duplicates are skipped.

The example page specifies a bottom left origin, but the challenge page just says to place each symbol at its coordinate and print to the console. Rendering y=0 as the top row produces readable text (WATER). Using a bottom left origin flips the letters upside down.

## Project Structure

Show the file tree with one line descriptions of each file.

## Built With

TypeScript
