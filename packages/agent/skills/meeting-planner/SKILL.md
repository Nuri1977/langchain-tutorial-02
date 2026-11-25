---
name: meeting-planner
description: Find a meeting time that works across time zones. Use when the user wants to schedule a call or a meeting with people in different cities or time zones.
---

# Meeting planner

## Steps

1. For every city, call get_current_time with its IANA time zone, to learn today's date and the local time.
2. Read references/working-hours.md: it has the working hours and the lunch break.
3. Find the hours that fall inside working hours in every city. Pick the earliest one.
4. Answer with a table: one row per city, with the meeting's local time.
5. If no hour works for everyone, say so, and suggest the hour that is outside working hours for the fewest people.
