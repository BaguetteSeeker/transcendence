*This project has been created as part of the 42 curriculum by lde-guil, barnaud, edelispo & epinaud.*

# Transcendence

## Description
TODO: goal of the project and overview. A marketplace where users buy and sell products;
payments are held in a smart-contract escrow on a test blockchain until delivery is confirmed.

Key features:
- TODO

## Instructions

### Prerequisites
- Docker + Docker Compose plugin
- GNU Make

### Run
```bash
cp .env.example .env   # then edit the secrets
make
```
Open https://localhost:8443 (self-signed certificate: accept the browser warning).
http://localhost:8080 redirects to it.

Other targets: `make down`, `make logs`, `make fclean`, `make re`.

## Team Information
| Login | Role(s) | Responsibilities |
|---|---|---|
| TODO | Developer (frontend) | TODO |
| TODO | TODO (PO / PM / Tech Lead) | TODO |
| TODO | TODO | TODO |
| TODO | TODO | TODO |

## Project Management
TODO: how work was split, meetings, tools (GitHub Issues...), communication channels (Discord...).

## Technical Stack
| Layer | Technology | Why |
|---|---|---|
| Frontend | Next.js 14 (React, TypeScript), Tailwind CSS | SSR for SEO on product pages |
| Backend | NestJS (TypeScript), argon2, JWT, class-validator | Modules, guards for roles, validation of every input |
| Database | PostgreSQL + Prisma ORM | Relational data, clear schema |
| Blockchain | Hardhat local chain, Solidity escrow contract | Trustless payments between buyer and seller |
| Reverse proxy | nginx (TLS) | HTTPS for every browser connection |

## Database Schema
See `backend/prisma/schema.prisma` (migrations in `backend/prisma/migrations`). TODO: add a diagram.

## Features List
| Feature | Member(s) | Description |
|---|---|---|
| TODO | | |

## Modules
| Module | Type | Points | Member(s) | Implementation |
|---|---|---|---|---|
| Frontend + backend frameworks | Major | 2 | | |
| User interaction (chat, profile, friends) | Major | 2 | | |
| Public API | Major | 2 | | |
| Real-time (WebSockets) | Major | 2 | | |
| Standard user management | Major | 2 | | |
| Advanced permissions | Major | 2 | | |
| LLM interface | Major | 2 | | |
| Module of choice: blockchain escrow payments | Major | 2 | | TODO: justification |
| Notification system | Minor | 1 | | |
| Server-Side Rendering | Minor | 1 | | |
| Custom design system | Minor | 1 | | |
| Advanced search | Minor | 1 | | |
| File upload | Minor | 1 | | |
| **Total** | | **21** | | |

## Individual Contributions
TODO

## Resources
TODO: documentation links, tutorials.

### AI usage
TODO: which tasks and which parts of the project used AI.
