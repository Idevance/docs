# Idevance Documentation

This repository owns the **product and technical documentation** for Idevance. Its primary deliverable is a clear, approachable, well-structured documentation site that helps both users and technical contributors understand the system and use it correctly.

The site is built with [VitePress](https://vitepress.dev/). VitePress is the publishing format; it is not the purpose of this project.

## Who this documentation serves

- **Users and operators** need an understandable introduction, task-oriented usage guides, configuration guidance, and clear descriptions of supported behavior and limitations.
- **Technical contributors** need an architectural overview, service and component boundaries, responsibilities, important concepts, and links to authoritative implementation or design sources.

## Documentation principles

1. **Start with the reader's goal.** Explain what a reader can accomplish before introducing internal terminology.
2. **Progress from overview to detail.** Provide a clear path from system orientation, to concepts, to practical procedures, and then technical architecture.
3. **Separate product behavior from implementation detail.** User guides describe observable workflows; technical pages explain architecture and implementation boundaries.
4. **Be explicit about status.** Distinguish released behavior, Alpha behavior, planned capabilities, examples, and unresolved decisions. Never describe a planned capability as available.
5. **Use consistent terminology and cross-links.** Define concepts once, link to their canonical explanation, and avoid competing names for the same thing.
6. **Prefer actionable examples.** Procedures should state prerequisites, steps, expected results, and relevant failure or limitation cases.
7. **Keep authority clear.** System architecture, Owner decisions, protocols, and governance are authoritative in [Idevance/dev-ai-om](https://github.com/Idevance/dev-ai-om). Actual service behavior is authoritative in the corresponding implementation repository. This repository explains and guides; it does not redefine those sources.

## Documentation structure

- `docs/guide/` — task-oriented user and operator guides, including first-use guidance, the end-to-end workflow, and troubleshooting.
- `docs/concepts/` — definitions and relationships for core concepts, plus a glossary.
- `docs/system/` — logical architecture, responsibility boundaries, authorization principles, Alpha status, and technical contributor onboarding.
- `docs/.vitepress/` — site navigation, theme, and VitePress configuration.

The site navigation is organized around three reader journeys:

1. **使用手册** — learn the system and complete common workflows.
2. **核心概念** — understand the vocabulary and relationships behind those workflows.
3. **系统与架构** — understand module boundaries, authorization, and where technical truth is maintained.

## Contributing documentation

When adding or changing a page:

- Identify the intended audience and the question the page answers.
- Put the page in the appropriate guide, concepts, or system section.
- Add it to the VitePress sidebar/navigation where readers would expect to find it.
- Link to related concepts and authoritative source material.
- State the applicable product version/status and avoid unsupported claims.
- Keep examples consistent with the current Alpha behavior unless explicitly labeled otherwise.
- Do not redefine a product decision, architecture contract, or cross-repository protocol in this repository.

## Local development

Requirements: Node.js and npm.

```bash
npm ci
npm run docs:dev
```

## Local source build and preview

```bash
npm run docs:build
npm run docs:preview
```

The source build can be run locally by a documentation contributor. When preparing a container image, the build is executed by the deployment workflow in `Idevance/deploy`. GitHub Actions does not build this project.

## Container and deployment boundary

This repository maintains the VitePress source, lockfile, Dockerfile, and Nginx configuration. It defines how the documentation site can be packaged, but it does not own Docker image construction, image publication, or host deployment.

[Idevance/deploy](https://github.com/Idevance/deploy) is responsible for checking out the exact docs commit, running the Docker build with approved base images, tagging/publishing the image through the approved infrastructure, and deploying it. Deployment details and operational configuration belong in that repository.

The Dockerfile requires operator-approved `NODE_IMAGE` and `NGINX_IMAGE` build arguments. Do not add credentials or environment-specific secrets to this repository.

## Current product status

The documentation currently describes Idevance 1.0 Alpha. Treat the deployed product as the source of truth for available UI and behavior. Where a capability is not yet available, the documentation must label it as a concept, planned capability, or limitation rather than implying it is implemented.
