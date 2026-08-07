# ADR 0004 - Entity-perspective information architecture

## Status
Accepted

## Context
The core idea EverPresence sells is that a place can be represented in decision-making. The site must make that idea felt, not just stated. A conventional services-page IA (features, benefits, pricing) would flatten the concept.

## Decision
Build the site around an entity-perspective spine. The home page centres on an interactive section (`EntityVoices`) where the reader selects a natural entity (river, mountain, jet stream, forest, and fire as the disturbance element) and sees: its perspective (what it would voice), how it is represented (steward plus stewarded agent), and a stance-to-policy trace. A second island (`PresenceFlow`) shows the mechanism as an animated diagram.

The remaining pages support this spine:
- `approach` explains the inclusion process and the CITAble Business credibility layer.
- `precedent` grounds the concept in real legal standing cases.
- `presence-assembly` explains the neutral delivery platform and the firewall.
- `about` and `contact` carry origin, conviction, and the team.

## Consequences
- The emotional and explanatory weight sits in two React islands; the rest of the site is static Astro.
- Fire is modelled as an element in the interaction (disturbance and risk), presented differently from steward-held places. It also serves as the rationed UI accent.
- The IA privileges understanding the idea over converting a lead; the CTA is a conversation, matching the venture's early stage.
