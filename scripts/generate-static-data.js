#!/usr/bin/env node

/**
 * Generate static data files for GitHub Pages deployment
 * This script copies startups.json and generates stats.json
 */

const fs = require('fs');
const path = require('path');

// Paths
const dataDir = path.join(__dirname, '..', 'data');
const publicDataDir = path.join(__dirname, '..', 'packages', 'web', 'public', 'data');

// Create public/data directory if it doesn't exist
if (!fs.existsSync(publicDataDir)) {
  fs.mkdirSync(publicDataDir, { recursive: true });
}

// Copy startups.json
const startupsPath = path.join(dataDir, 'startups.json');
const startups = JSON.parse(fs.readFileSync(startupsPath, 'utf8'));
fs.writeFileSync(
  path.join(publicDataDir, 'startups.json'),
  JSON.stringify(startups, null, 2)
);

// Generate stats.json
const totalFunding = startups.reduce((sum, s) =>
  sum + (s.metrics.totalFunding || 0), 0
);

const totalUsers = startups.reduce((sum, s) =>
  sum + (s.metrics.estimatedUsers || 0), 0
);

const valuations = startups
  .map(s => s.metrics.valuation)
  .filter(v => v !== null);

const averageValuation = valuations.length > 0
  ? valuations.reduce((sum, v) => sum + v, 0) / valuations.length
  : 0;

const stats = {
  totalStartups: startups.length,
  totalFunding,
  totalUsers,
  averageValuation,
  lastUpdated: new Date().toISOString()
};

fs.writeFileSync(
  path.join(publicDataDir, 'stats.json'),
  JSON.stringify(stats, null, 2)
);

console.log('✅ Static data files generated successfully!');
console.log(`   - ${publicDataDir}/startups.json`);
console.log(`   - ${publicDataDir}/stats.json`);