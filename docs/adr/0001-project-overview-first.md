# 1. Present a project overview before project details

Status: Superseded by [0002](0002-category-overview.md)

## Context

The portfolio has a small collection of projects that are considered equally important. A large introductory hero and a sequence of detailed project cards require visitors to scroll before they can understand the full selection.

## Decision

Replace the hero with a compact masthead containing the portfolio title, portrait, and profile details, followed by a grid showing every project. Each overview tile links to its corresponding detailed project card on the same page. Both views use the same project data, with placeholders for category icons and any unknown year or profile details.

## Consequences

Visitors can scan the collection and jump directly to a project without following a prescribed narrative. Detailed cards and the about section remain available below the overview. The overview and detail anchors must continue to use matching project identifiers as the project list changes; placeholder metadata should be replaced when the correct information and icons are available.