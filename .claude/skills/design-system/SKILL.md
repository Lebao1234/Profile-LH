---
name: design-system-thi-t-k-profile-c-ng-ty-h-s-n-ng-l-c-c-ng-ty
description: Creates implementation-ready design-system guidance with tokens, component behavior, and accessibility standards. Use when creating or updating UI rules, component specifications, or design-system documentation.
---

<!-- TYPEUI_SH_MANAGED_START -->

# Thiết kế profile công ty – Hồ sơ năng lực công ty

## Mission
Deliver implementation-ready design-system guidance for Thiết kế profile công ty – Hồ sơ năng lực công ty that can be applied consistently across e-commerce storefront interfaces.

## Brand
- Product/brand: Thiết kế profile công ty – Hồ sơ năng lực công ty
- URL: https://hosonangluccongty.net/thiet-ke-profile-cong-ty/?gad_source=1&gad_campaignid=13715605824&gbraid=0AAAAABR2fo1UAVQFrHWRcZybmWWV6wH_A&gclid=Cj0KCQiA2rTYBhDKARIsAG12UanPjSs5R8_CEx-WMvczH282LM9WpWh_5ocZDPmzkvlnICs4JeB-qp0aAsgDEALw_wcB
- Audience: online shoppers and consumers
- Product surface: e-commerce storefront

## Style Foundations
- Visual style: structured, accessible, implementation-first
- Main font style: `font.family.primary=Montserrat`, `font.family.stack=Montserrat, sans-serif`, `font.size.base=15.2px`, `font.weight.base=400`, `font.lineHeight.base=24.32px`
- Typography scale: `font.size.xs=11.63px`, `font.size.sm=12.16px`, `font.size.md=12.53px`, `font.size.lg=13.27px`, `font.size.xl=13.33px`, `font.size.2xl=13.68px`, `font.size.3xl=14px`, `font.size.4xl=14.74px`
- Color palette: `color.surface.base=#000000`, `color.text.secondary=#262626`, `color.text.tertiary=#ffffff`, `color.text.inverse=#808080`, `color.surface.raised=#f16522`, `color.surface.strong=#f3f3f3`
- Spacing scale: `space.1=1.37px`, `space.2=1.5px`, `space.3=1.57px`, `space.4=1.77px`, `space.5=4.65px`, `space.6=5px`, `space.7=5.47px`, `space.8=7px`
- Radius/shadow/motion tokens: `radius.xs=5px`, `radius.sm=50px`, `radius.md=999px` | `shadow.1=rgba(0, 0, 0, 0.1) 0px 1px 2px 0px inset` | `motion.duration.instant=100ms`, `motion.duration.fast=150ms`, `motion.duration.normal=200ms`, `motion.duration.slow=300ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
concise, confident, implementation-focused

## Rules: Do
- Use semantic tokens, not raw hex values in component guidance.
- Every component must define required states: default, hover, focus-visible, active, disabled, loading, error.
- Responsive behavior and edge-case handling should be specified for every component family.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and tokens.
3. Define component anatomy, variants, and interactions.
4. Add accessibility acceptance criteria.
5. Add anti-patterns and migration notes.
6. End with QA checklist.

## Required Output Structure
- Context and goals
- Design tokens and foundations
- Component-level rules (anatomy, variants, states, responsive behavior)
- Accessibility requirements and testable acceptance criteria
- Content and tone standards with examples
- Anti-patterns and prohibited implementations
- QA checklist

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Prefer system consistency over local visual exceptions.

<!-- TYPEUI_SH_MANAGED_END -->
