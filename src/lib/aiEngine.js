/**
 * aiEngine.js
 * Rule-based AI assistant that answers visitor questions using ai-knowledge.json.
 * No external API needed — all responses are derived from the knowledge base.
 */

let kb = null;

export async function loadKnowledgeBase() {
  if (kb) return kb;
  const res = await fetch('/data/ai-knowledge.json');
  kb = await res.json();
  return kb;
}

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim();
}

function score(query, triggers) {
  const q = normalize(query);
  let best = 0;
  for (const t of triggers) {
    if (q.includes(normalize(t))) {
      // longer trigger = more specific = higher score
      const s = normalize(t).split(' ').length;
      if (s > best) best = s;
    }
  }
  return best;
}

function buildSkillsAnswer(kb) {
  const lines = Object.entries(kb.skills)
    .map(([cat, items]) => `• ${cat}: ${items.join(', ')}`);
  return `Here are Satyam's technical skills:\n\n${lines.join('\n')}`;
}

function buildProjectsAnswer(kb) {
  const featured = kb.projects.filter(p => p.featured);
  const lines = featured.map(p => `• ${p.title} — ${p.description}`);
  return `Satyam's featured projects:\n\n${lines.join('\n')}\n\nSee the Projects section for full details and links!`;
}

function buildExperienceAnswer(kb) {
  const lines = kb.experience.map(e => `• ${e.role} @ ${e.company} (${e.period})`);
  return `Satyam's work history:\n\n${lines.join('\n')}\n\nHe has ${kb.owner.yearsExperience}+ years of professional experience.`;
}

export function getAIResponse(query, knowledgeBase) {
  if (!knowledgeBase) return "I'm still loading my knowledge base. Please try again in a moment!";

  const q = normalize(query);

  // Special compound intents
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('know') || q.includes('language') || q.includes('framework') || q.includes('tool')) {
    return buildSkillsAnswer(knowledgeBase);
  }
  if ((q.includes('project') || q.includes('built') || q.includes('portfolio') || q.includes('work') || q.includes('showcase')) && !q.includes('experience') && !q.includes('job')) {
    return buildProjectsAnswer(knowledgeBase);
  }
  if (q.includes('experience') || q.includes('background') || q.includes('history') || q.includes('worked') || q.includes('career') || q.includes('job')) {
    return buildExperienceAnswer(knowledgeBase);
  }

  // FAQ matching — find best scoring entry
  let bestScore = 0;
  let bestAnswer = null;

  for (const faq of knowledgeBase.faq) {
    const s = score(query, faq.triggers);
    if (s > bestScore) {
      bestScore = s;
      bestAnswer = faq.answer;
    }
  }

  if (bestAnswer && bestScore > 0) return bestAnswer;

  // Fallback
  return `I'm not sure about that, but you can reach Satyam directly at ${knowledgeBase.owner.email} — he'll be happy to help! You can also check the sections above for more info.`;
}

export function getSuggestions(knowledgeBase) {
  return knowledgeBase?.suggestions ?? [];
}
