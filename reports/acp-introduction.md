Title: Introduction - Agent Client Protocol

URL Source: https://agentclientprotocol.com/get-started/introduction

Markdown Content:
# Introduction - Agent Client Protocol

[Skip to main content](https://agentclientprotocol.com/get-started/introduction#content-area)

[Agent Client Protocol home page![Image 1: light logo](https://mintcdn.com/zed-685ed6d6/ZwvtxaoaZwBJrK5s/logo/light.svg?fit=max&auto=format&n=ZwvtxaoaZwBJrK5s&q=85&s=0c3a91b5b58329f66ffe53c9d5b300a2)![Image 2: dark logo](https://mintcdn.com/zed-685ed6d6/ZwvtxaoaZwBJrK5s/logo/dark.svg?fit=max&auto=format&n=ZwvtxaoaZwBJrK5s&q=85&s=99cc8d69910f89294f950a22e9dfc988)](https://agentclientprotocol.com/)

Search...

⌘K

##### Get Started

*   [Introduction](https://agentclientprotocol.com/get-started/introduction)
*   [Architecture](https://agentclientprotocol.com/get-started/architecture)
*   [Agents](https://agentclientprotocol.com/get-started/agents)
*   [Clients](https://agentclientprotocol.com/get-started/clients)
*   [ACP Registry](https://agentclientprotocol.com/get-started/registry)

##### Protocol

*   [Overview](https://agentclientprotocol.com/protocol/overview)
*   [Initialization](https://agentclientprotocol.com/protocol/initialization)
*   [Session Setup](https://agentclientprotocol.com/protocol/session-setup)
*   [Session List](https://agentclientprotocol.com/protocol/session-list)
*   [Prompt Turn](https://agentclientprotocol.com/protocol/prompt-turn)
*   [Content](https://agentclientprotocol.com/protocol/content)
*   [Tool Calls](https://agentclientprotocol.com/protocol/tool-calls)
*   [File System](https://agentclientprotocol.com/protocol/file-system)
*   [Terminals](https://agentclientprotocol.com/protocol/terminals)
*   [Agent Plan](https://agentclientprotocol.com/protocol/agent-plan)
*   [Session Modes](https://agentclientprotocol.com/protocol/session-modes)
*   [Session Config Options](https://agentclientprotocol.com/protocol/session-config-options)
*   [Slash Commands](https://agentclientprotocol.com/protocol/slash-commands)
*   [Extensibility](https://agentclientprotocol.com/protocol/extensibility)
*   [Transports](https://agentclientprotocol.com/protocol/transports)
*   [Schema](https://agentclientprotocol.com/protocol/schema)

##### Libraries

*   [Kotlin](https://agentclientprotocol.com/libraries/kotlin)
*   [Java](https://agentclientprotocol.com/libraries/java)
*   [Python](https://agentclientprotocol.com/libraries/python)
*   [Rust](https://agentclientprotocol.com/libraries/rust)
*   [TypeScript](https://agentclientprotocol.com/libraries/typescript)
*   [Community](https://agentclientprotocol.com/libraries/community)

*   [GitHub](https://github.com/agentclientprotocol/agent-client-protocol)
*   [Zed Industries](https://zed.dev/)
*   [JetBrains](https://jetbrains.com/)
*    

[Agent Client Protocol home page![Image 3: light logo](https://mintcdn.com/zed-685ed6d6/ZwvtxaoaZwBJrK5s/logo/light.svg?fit=max&auto=format&n=ZwvtxaoaZwBJrK5s&q=85&s=0c3a91b5b58329f66ffe53c9d5b300a2)![Image 4: dark logo](https://mintcdn.com/zed-685ed6d6/ZwvtxaoaZwBJrK5s/logo/dark.svg?fit=max&auto=format&n=ZwvtxaoaZwBJrK5s&q=85&s=99cc8d69910f89294f950a22e9dfc988)](https://agentclientprotocol.com/)

Search...

⌘K

*   [GitHub](https://github.com/agentclientprotocol/agent-client-protocol)
*   [Zed Industries](https://zed.dev/)
*   [JetBrains](https://jetbrains.com/)

Search...

Navigation

Get Started

Introduction

[Protocol](https://agentclientprotocol.com/get-started/introduction)[RFDs](https://agentclientprotocol.com/rfds/about)[Community](https://agentclientprotocol.com/community/communication)[Publications](https://agentclientprotocol.com/publications)[Updates](https://agentclientprotocol.com/updates)[Brand](https://agentclientprotocol.com/brand)

[Protocol](https://agentclientprotocol.com/get-started/introduction)[RFDs](https://agentclientprotocol.com/rfds/about)[Community](https://agentclientprotocol.com/community/communication)[Publications](https://agentclientprotocol.com/publications)[Updates](https://agentclientprotocol.com/updates)[Brand](https://agentclientprotocol.com/brand)

Get Started

# Introduction

Copy page

Get started with the Agent Client Protocol.

Copy page

The Agent Client Protocol (ACP) standardizes communication between code editors/IDEs and coding agents and is suitable for both local and remote scenarios.
## [​](https://agentclientprotocol.com/get-started/introduction#why-acp)

Why ACP?

AI coding agents and editors are tightly coupled but interoperability isn’t the default. Each editor must build custom integrations for every agent they want to support, and agents must implement editor-specific APIs to reach users. This creates several problems:
*   Integration overhead: Every new agent-editor combination requires custom work
*   Limited compatibility: Agents work with only a subset of available editors
*   Developer lock-in: Choosing an agent often means accepting their available interfaces

ACP solves this by providing a standardized protocol for agent-editor communication, similar to how the [Language Server Protocol (LSP)](https://microsoft.github.io/language-server-protocol/) standardized language server integration.Agents that implement ACP work with any compatible editor. Editors that support ACP gain access to the entire ecosystem of ACP-compatible agents. This decoupling allows both sides to innovate independently while giving developers the freedom to choose the best tools for their workflow.
## [​](https://agentclientprotocol.com/get-started/introduction#overview)

Overview

ACP assumes that the user is primarily in their editor, and wants to reach out and use agents to assist them with specific tasks.ACP is suitable for both local and remote scenarios:
*   **Local agents** run as sub-processes of the code editor, communicating via JSON-RPC over stdio.
*   **Remote agents** can be hosted in the cloud or on separate infrastructure, communicating over HTTP or WebSocket

Full support for remote agents is a work in progress. We are actively collaborating with agentic platforms to ensure the protocol addresses the specific requirements of cloud-hosted and remote deployment scenarios.

The protocol re-uses the JSON representations used in MCP where possible, but includes custom types for useful agentic coding UX elements, like displaying diffs.The default format for user-readable text is Markdown, which allows enough flexibility to represent rich formatting without requiring that the code editor is capable of rendering HTML.

Was this page helpful?

Yes No

[Architecture Overview of the Agent Client Protocol architecture. Next](https://agentclientprotocol.com/get-started/architecture)

⌘I

[github](https://github.com/agentclientprotocol/agent-client-protocol)

[Powered by This documentation is built and hosted on Mintlify, a developer documentation platform](https://www.mintlify.com/?utm_campaign=poweredBy&utm_medium=referral&utm_source=zed-685ed6d6)

On this page

*   [Why ACP?](https://agentclientprotocol.com/get-started/introduction#why-acp)
*   [Overview](https://agentclientprotocol.com/get-started/introduction#overview)
