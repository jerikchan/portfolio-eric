import type { KaratProject } from '@/lib/karat-practice';

export const yiruo = [
  {
    slug: "yiruo-ai-chat",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/yiruo-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        zh: {
          question: "你在翼若 AI Chat 网页应用中负责哪些部分？",
          quickAnswer: "我负责翼若 AI Chat 的多个前端模块，包括聊天、免费体验、登录、设置和支付页面。我改进了流式对话体验，处理客户端状态和消息渲染，也把账户和支付界面接入现有服务。",
          fullAnswer: "翼若 AI Chat 是提供对话、账户设置和付费套餐的浏览器应用。它位于仓库中的 web-bot 包，可以独立构建。我负责多个前端区域。在聊天侧，我处理流式体验、会话历史，以及 Markdown、代码和数学内容的渲染。在账户和订阅侧，我开发或维护相关界面并接入现有服务，也处理加载、错误等反馈状态。我的主要贡献是用户在浏览器中聊天、管理账户或选择付费套餐时使用的界面和交互。",
          talkingPoints: [
            "前端职责范围",
            "流式对话与历史记录",
            "账户和支付服务接入"
          ],
          followUps: [
            "前端如何展示支付错误？",
            "你认为哪种聊天状态最重要？"
          ]
        },
        explanationEn: "Explain your responsibilities through the end-user journey. Keep the discussion of accounts, subscriptions, and payments within frontend integration.",
        needsConfirmationEn: [
          "Confirm one page you can walk through, its state transitions, and the scope of your delivery."
        ],
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did you own in the Yiruo AI Chat web app?",
        explanationZh: "从最终用户路径说职责。账户、订阅和支付只讲前端集成。",
        quickAnswer: "I owned several frontend areas of Yiruo AI Chat, including chat, free access, sign-in, settings, and payment pages. I improved the streaming conversation experience and worked on client state and message rendering. I also connected account and payment screens to existing services.",
        fullAnswer: "Yiruo AI Chat was the browser app for conversations, account settings, and paid plans. It lived in the web-bot package, which could build independently within the repository. My ownership covered several frontend areas. On the chat side, I worked on the streaming experience, conversation history, and rendering content such as Markdown, code, and math. For accounts and subscriptions, I built or maintained the relevant interfaces and connected them to existing services. I handled feedback states such as loading and errors. My main contribution was the browser experience users worked through when chatting, managing their account, or choosing a paid plan.",
        talkingPoints: [
          "Frontend ownership",
          "Streaming and history",
          "Account and payment service integration"
        ],
        followUps: [
          "How did the frontend show a payment error?",
          "Which chat state did you find most important?"
        ],
        vocabulary: [
          {
            term: "service integration",
            meaningZh: "服务接口集成"
          },
          {
            term: "conversation history",
            meaningZh: "会话历史"
          }
        ],
        needsConfirmation: [
          "确认一个可展开的页面、状态迁移和本人交付边界。"
        ]
      },
      {
        id: "streaming",
        zh: {
          question: "为什么在浏览器里处理流式 AI 聊天比较棘手？",
          quickAnswer: "应用需要在回复尚未接收完时就显示内容，同时让会话状态保持一致。我做了流式体验和消息渲染。一个取舍是内容不完整时该多频繁地更新界面，尤其是在回复包含 Markdown 或代码时。",
          fullAnswer: "流式回复分批到达浏览器，所以界面需要体现当前进行到哪一步。我在翼若 AI Chat 做了流式交互、客户端状态，以及 Markdown、代码和数学内容的渲染。我会先把收到的更新追踪到对应会话，再检查屏幕此时显示了什么。更频繁的更新会让人感觉回复来得更快，但也可能增加渲染工作。我会测试流提前中断或用户切换会话时的情况。具体怎样缓冲和处理中断，需要查看实际实现。",
          talkingPoints: [
            "增量返回的回复",
            "将更新关联到正确会话",
            "权衡响应速度和渲染开销"
          ],
          followUps: [
            "你怎样防止回复写入错误的会话？",
            "回复只收到一部分就失败了，用户应该看到什么？"
          ],
          star: {
            situation: "聊天界面要显示流式回复和富文本消息。",
            task: "管理会话状态，并显示持续到达的内容。",
            action: "处理流式体验、客户端状态和消息渲染。",
            result: "前端支持了流式聊天、历史和富文本内容。"
          }
        },
        explanationEn: "Describe the streaming and state work you did first. Use a hypothetical example to discuss incremental rendering and failure handling.",
        needsConfirmationEn: [
          "Confirm the SSE event protocol, cancellation or retry policy, and an actual interrupted stream."
        ],
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "What makes streaming AI chat tricky to handle in a browser?",
        explanationZh: "先讲已做的流式对话与状态，再用假设说明增量渲染和错误边界。",
        quickAnswer: "The app had to show a response while it was still arriving and keep the user's conversation state coherent. I worked on the streaming experience and message rendering. One trade-off is how often to update the screen while the content is incomplete, especially when it includes Markdown or code.",
        fullAnswer: "A streaming response reaches the browser in parts, so the UI has to represent work in progress. In Yiruo AI Chat, I worked on the streaming conversation UX, client state, and rendering Markdown, code, and math content. I would trace the incoming response to its conversation, then check what the screen renders at that moment. More frequent updates can make the response feel immediate and can also add rendering work. I would test what happens when a stream stops early or users switch conversations. The exact buffering and interruption policy should come from the implementation.",
        talkingPoints: [
          "Incremental response",
          "Associate updates with the conversation",
          "Balance responsiveness and rendering work"
        ],
        followUps: [
          "How would you avoid writing into the wrong conversation?",
          "What should the user see after a partial response fails?"
        ],
        vocabulary: [
          {
            term: "partial response",
            meaningZh: "未完整返回的回答"
          },
          {
            term: "rendering cadence",
            meaningZh: "界面更新频率"
          }
        ],
        needsConfirmation: [
          "确认 SSE 事件协议、取消或重试策略，以及真实中断案例。"
        ],
        star: {
          situation: "The chat UI displayed streamed responses and rich message content.",
          task: "Manage conversation state and make incoming content visible.",
          action: "Work on the streaming experience, client state, and message rendering.",
          result: "The frontend supported streaming chat, history, and rich content."
        }
      },
      {
        id: "value",
        zh: {
          question: "如何判断聊天和订阅界面的改动是否帮到了用户？",
          quickAnswer: "聊天方面，我会衡量用户多快看到第一段可读内容，以及有多少轮对话能在没有可见错误的情况结束。订阅方面，我会看完成率和用户在哪一步退出。两者都需要可比的流量和可信的基线。",
          fullAnswer: "聊天和订阅的目标不同，我会分别选指标。聊天侧，我会看第一段可读内容何时出现、一轮对话能否结束，以及界面怎样处理失败。这可以区分浏览器里的表现和等待服务的时间。订阅页面方面，我会追踪用户从选套餐到看到支付结果的路径，找出他们在哪一步停下。我能说明做过的前端功能和服务集成。要声称留存或转化变好了，还需要产品数据并考虑同期其他改动。",
          talkingPoints: [
            "首段可读内容出现时间",
            "完成的对话轮次",
            "订阅流程完成情况"
          ],
          followUps: [
            "如何区分服务延迟与界面处理耗时？",
            "还有哪些因素会影响支付完成率？"
          ]
        },
        explanationEn: "Measure chat and subscriptions separately. Account for model speed and other factors before attributing payment changes to frontend work.",
        needsConfirmationEn: [
          "Confirm whether streaming instrumentation, a subscription funnel, and comparable versions are available."
        ],
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you tell whether the chat and subscription UI changes helped users?",
        explanationZh: "把聊天体验与付费流程分开衡量，避免把模型速度或付费变化归因于前端。",
        quickAnswer: "For chat, I would measure the time until users see the first readable content and how often turns finish without a visible error. For subscriptions, I would look at completion and where users drop off. Both measures would need comparable traffic and a reliable baseline.",
        fullAnswer: "I would choose separate measures for chat and subscription because the experiences have different goals. On chat, I would observe when the first readable content appears, whether the turn finishes, and how the UI handles failures. That would help separate what happens in the browser from time spent waiting for the service. On subscription pages, I would trace the user journey from choosing a plan to seeing the payment outcome and identify where people stop. I can describe the frontend work and service integration. A claim about retention or conversion would need product data and context for other changes.",
        talkingPoints: [
          "First readable content",
          "Completed turns",
          "Subscription flow completion"
        ],
        followUps: [
          "How would you separate service latency from UI time?",
          "What else could affect payment completion?"
        ],
        vocabulary: [
          {
            term: "drop-off",
            meaningZh: "流程中途流失"
          },
          {
            term: "visible error",
            meaningZh: "用户看得到的错误"
          }
        ],
        needsConfirmation: [
          "确认是否有流式体验埋点、付费漏斗和可对比版本。"
        ]
      }
    ]
  },
  {
    slug: "yiruo-ai-search",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/yiruo-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        zh: {
          question: "翼若 AI Search 是做什么的，你负责哪些部分？",
          quickAnswer: "翼若 AI Search 让用户用自然语言提问，并查看附有来源信息的回答。我负责独立应用的前端界面和交互，包括提问输入、推荐问题、回答模式、结果、来源，以及重命名或删除历史会话等操作。",
          fullAnswer: "这是一个对话式搜索应用。用户可以自己提问或从建议问题开始，选择回答模式，再阅读带来源信息的回答。我负责独立网页应用的界面和交互，包括搜索输入、问题建议、创意、平衡和精准模式，以及回答和来源的展示。我也实现了历史会话的浏览、重命名和删除。技术上，我通过共享聊天状态和请求 Hook 把流式结果接入界面，用 Markdown 组件渲染回复。搜索和来源检索由应用服务提供。",
          talkingPoints: [
            "问题输入与建议",
            "回答模式与来源",
            "会话历史"
          ],
          followUps: [
            "界面怎样呈现不同回答模式？",
            "来源信息由哪里提供？"
          ]
        },
        explanationEn: "Walk through asking a question and seeing a sourced answer. Describe frontend interactions separately from search and model services.",
        needsConfirmationEn: [
          "Confirm the exact protocol for response-mode parameters and source data."
        ],
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did the Yiruo AI Search app do, and which parts did you own?",
        explanationZh: "说清从提问到带来源回答的体验，前端拥有交互，搜索与模型是服务能力。",
        quickAnswer: "Yiruo AI Search let users ask questions in natural language and read a response with source information. I owned the standalone frontend UI and interactions, including the prompt input, suggestions, response modes, results, sources, and history actions like renaming or deleting a conversation.",
        fullAnswer: "The app was a conversational search experience. Users could start with a question or a suggestion, choose a response mode, and read an answer with source information. I owned the standalone web app's UI and interactions. That covered the search input, prompt suggestions, creative, balanced, and precise modes, and the way answers and sources appeared. I also implemented browsing, renaming, and deleting conversations in the history. On the technical side, I used shared chat state and request hooks to connect streamed results to the interface, with Markdown components for response rendering. Search and source retrieval were provided by application services.",
        talkingPoints: [
          "Prompt and suggestions",
          "Modes and sources",
          "Conversation history"
        ],
        followUps: [
          "How did the UI represent the response mode?",
          "Where did source information come from?"
        ],
        vocabulary: [
          {
            term: "source link",
            meaningZh: "来源链接"
          },
          {
            term: "response mode",
            meaningZh: "回答模式"
          }
        ],
        needsConfirmation: [
          "确认模式参数与来源数据的具体协议。"
        ]
      },
      {
        id: "state",
        zh: {
          question: "你怎样把流式搜索、历史会话和来源展示关联起来？",
          quickAnswer: "我通过共享聊天状态和请求 Hook 接入流式搜索。Markdown 组件渲染回答，界面同时展示来源和会话历史。设计上要考虑的是，用户切换上下文时，后续回复仍应归到正确的会话。",
          fullAnswer: "前端需要在用户当前搜索会话的上下文里展示流式回复。我用共享聊天状态和请求 Hook 把这些交互连接起来。Markdown 组件负责回答的格式，界面也展示来源信息和会话历史。共享状态的一个取舍是页面的多个部分可以读取同一份会话状态，但每次更新仍然要有明确归属。我会测试这样的情况：发起搜索后切换会话，再确认后续更新有没有写入正确的会话。我也会检查缺少来源信息时的表现。",
          talkingPoints: [
            "请求 Hook",
            "共享会话状态",
            "验证上下文变化和来源缺失"
          ],
          followUps: [
            "进行中的回复会保存在哪里？",
            "没有返回来源时，你会显示什么？"
          ],
          star: {
            situation: "搜索前端包含流式结果、来源和可编辑的历史。",
            task: "让服务回复关联到正确的界面上下文。",
            action: "使用共享聊天状态、请求 Hook 和 Markdown 渲染。",
            result: "用户可以查看回复及来源，并管理会话。"
          }
        },
        explanationEn: "Explain the boundaries between requests, state, and rendering. Treat concurrency or out-of-order updates as cases you would test.",
        needsConfirmationEn: [
          "Confirm when streamed sources arrived, how state was assigned when switching conversations, and how actual failures were handled."
        ],
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did you connect streaming search to history and source display?",
        explanationZh: "解说请求、状态和渲染的边界。并发或乱序策略只能以验证方案表达。",
        quickAnswer: "I connected streaming search interactions through shared chat state and request hooks. Markdown components rendered the answer, and the interface showed source information and history. The design question is how to keep a response tied to the right conversation as users change context.",
        fullAnswer: "The frontend needed to display a streamed answer in the context of the user's search conversation. I used shared chat state and request hooks to connect those interactions. Markdown components handled answer formatting, and the UI included source information and conversation history. A trade-off with shared state is that several parts of the screen can read one conversation state, and updates still need a clear scope. If I were testing a difficult case, I would start a search, switch conversations, and verify that later updates go to the right conversation. I would also check what happens when source information is missing.",
        talkingPoints: [
          "Request hooks",
          "Shared conversation state",
          "Check context changes and missing sources"
        ],
        followUps: [
          "Where would you keep an in-progress response?",
          "What would you show if no source is returned?"
        ],
        vocabulary: [
          {
            term: "shared client state",
            meaningZh: "共享客户端状态"
          },
          {
            term: "in-progress response",
            meaningZh: "正在返回的回答"
          }
        ],
        needsConfirmation: [
          "确认流式来源到达顺序、切换时状态归属和真实故障处理。"
        ],
        star: {
          situation: "The search frontend combined streaming results, sources, and editable history.",
          task: "Connect the service response to the right UI context.",
          action: "Use shared chat state, request hooks, and Markdown rendering.",
          result: "Users could see a response and its sources and manage their conversations."
        }
      },
      {
        id: "value",
        zh: {
          question: "你会怎样衡量翼若 AI Search 是否给用户提供了有用的结果？",
          quickAnswer: "界面允许用户看整理后的回答，也能查看出处。我会检查用户是否能完成一项具体任务并找到支持它的来源。我也会记录失败或在加载时被放弃的搜索，再结合服务端和浏览器耗时排查原因。",
          fullAnswer: "有价值的结果是用户提出问题后获得可用信息，并在需要证据时能查看出处。我会挑选有明确任务的代表性查询，观察用户是否能完成任务。点击来源只说明用户打开了链接，还要单独检查该来源是否支持回答。对前端，我会观察内容可见时间、错误和搜索中途退出的情况。我能说明我们做过的对话和来源展示功能。更进一步的质量或参与度结论需要可比的查询数据和反馈。",
          talkingPoints: [
            "任务完成情况",
            "查看来源",
            "结果可见耗时"
          ],
          followUps: [
            "来源点击率更低一定是坏事吗？",
            "你会怎样比较回答模式不同的两个版本？"
          ]
        },
        explanationEn: "Assess usefulness for a concrete task and whether users can inspect the sources. Distinguish clicking a source from verifying an answer.",
        needsConfirmationEn: [
          "Confirm usability feedback, source-click data, and the quality assessment method."
        ],
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you measure whether Yiruo AI Search gave users a useful result?",
        explanationZh: "把结果任务适用性与来源可见性结合，再区分点击行为和回答质量。",
        quickAnswer: "The UI let users read a synthesized answer and inspect sources. I would measure whether users could answer a concrete task and find a supporting source. I would also track searches that failed or were abandoned while loading, using service and browser timings to understand why.",
        fullAnswer: "The useful outcome is that someone asks a question, gets information they can use, and can inspect the source when they need evidence. I would test representative queries with a known task and watch whether users could complete it. A source click shows interaction with a link. A separate check would look at whether that source supports the answer. For the frontend, I would monitor time to visible content, errors, and abandonment during the search. I can describe the conversation and source display we built. Stronger claims about search quality or engagement would need comparable query data and user feedback.",
        talkingPoints: [
          "Task success",
          "Source inspection",
          "Time to visible results"
        ],
        followUps: [
          "Would a lower source click rate always be bad?",
          "How would you compare two versions with different response modes?"
        ],
        vocabulary: [
          {
            term: "source attribution",
            meaningZh: "来源归属"
          },
          {
            term: "search abandonment",
            meaningZh: "搜索过程放弃"
          }
        ],
        needsConfirmation: [
          "确认真实可用性反馈、来源点击数据和质量评估方法。"
        ]
      }
    ]
  },
  {
    slug: "yiruo-ai-painting",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/yiruo-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        zh: {
          question: "你在翼若 AI 创作与工作流应用里实现了什么？",
          quickAnswer: "我负责创作应用的多个前端区域。我实现了工作流列表与详情、模型发现、个人空间，以及 ComfyUI 和实时画布等工具入口。我还参与了个人资料、工作流管理、订阅页面及相关 API 的接入。",
          fullAnswer: "这个翼若网页应用用于发现和管理 ComfyUI 工作流，也提供在线创作工具。我的前端工作包括列表、详情页、模型发现和个人空间。我还实现了 ComfyUI、实时画布及文字、Logo、二维码和图像提取工具的入口和界面。管理侧涉及工作流页面、个人资料和订阅。我按页面需要接入上传、工作流和用户 API。这些功能都在可以独立构建的 web-painting 应用中。我能详细介绍浏览器端界面，以及它如何调用现有服务。",
          talkingPoints: [
            "发现工作流",
            "创作工具入口",
            "上传与管理服务接入"
          ],
          followUps: [
            "能介绍一个工作流详情页吗？",
            "上传 API 给前端提供了什么？"
          ]
        },
        explanationEn: "Describe your responsibilities in the order creators encounter them: discovering a workflow, opening a tool, and managing their content.",
        needsConfirmationEn: [
          "Confirm one released page flow and the upload process that went with it."
        ],
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did you build in Yiruo's AI Creation and Workflows app?",
        explanationZh: "按发现工作流、进入创作工具、管理个人内容的顺序介绍职责。",
        quickAnswer: "I owned several frontend areas in the creation app. I built workflow listings and details, model discovery, personal spaces, and entry points for tools such as ComfyUI and the real-time canvas. I also worked on profile, workflow management, subscriptions, and the relevant API integrations.",
        fullAnswer: "This was the Yiruo web app for discovering and managing ComfyUI workflows and using creation tools. My frontend work included the listings, detail pages, model discovery, and personal spaces. I also built entry points and interfaces for ComfyUI, the real-time canvas, and tools for text, logos, QR codes, and image extraction. Compared with the discovery side, the management side included workflow pages, profiles, and subscriptions. I integrated upload, workflow, and user APIs where these pages needed them. Each area was part of the independently buildable web-painting app. The work I can walk through is the browser interface and how it called existing application services.",
        talkingPoints: [
          "Workflow discovery",
          "Creation-tool entry points",
          "Upload and management integration"
        ],
        followUps: [
          "Can you walk through a workflow detail page?",
          "What did the upload API provide to the frontend?"
        ],
        vocabulary: [
          {
            term: "workflow listing",
            meaningZh: "工作流列表"
          },
          {
            term: "personal workspace",
            meaningZh: "个人空间"
          }
        ],
        needsConfirmation: [
          "确认一个已上线的页面链路和相应上传流程。"
        ]
      },
      {
        id: "boundaries",
        zh: {
          question: "你怎样划分工作流发现、编辑工具与模型执行的职责？",
          quickAnswer: "应用为工作流发现、个人空间和创作工具提供独立的前端区域。我开发了界面，并接入工作流、上传和用户 API。模型执行和图像生成由应用服务或运行环境负责。难点之一是在跨越这个边界时给用户明确反馈。",
          fullAnswer: "前端既要支持浏览工作流，也要让用户进入创作工具。应用使用 Next.js App Router 路由组织工作流发现、个人空间和画布等区域。我实现了这些界面并接入现有 API。服务边界很重要：界面呈现可操作的内容，而图像生成和模型执行运行在应用服务或运行环境里。拆分后职责更清楚，在交接处也需要给用户明确反馈。若要改流程，我会先测试上传或工作流请求成功与失败时的表现。",
          talkingPoints: [
            "发现与创作工具的职责",
            "前端和运行环境的边界",
            "交接处的用户反馈"
          ],
          followUps: [
            "上传很慢时你会展示什么？",
            "返回工作流列表时应保留哪些状态？"
          ],
          star: {
            situation: "用户需要发现工作流并使用在线创作工具。",
            task: "开发前端体验并接入对应服务。",
            action: "使用路由划分界面，并接入上传、工作流和用户 API。",
            result: "应用支持浏览、管理和进入创作工具。"
          }
        },
        explanationEn: "Describe the existing routes and service boundaries. Present loading or failure handling as engineering reasoning to verify.",
        needsConfirmationEn: [
          "Confirm actual upload error handling, canvas state persistence, and API interactions."
        ],
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did you keep workflow discovery, editing tools, and model execution separate?",
        explanationZh: "讲已有独立路由和服务边界，并把加载或失败处理写成工程推演。",
        quickAnswer: "The app had separate frontend areas for workflow discovery, personal spaces, and creation tools. I built interfaces and connected the workflow, upload, and user APIs. Model execution and image generation belonged to the application services or runtime. A challenge is giving users clear feedback across that boundary.",
        fullAnswer: "The frontend had to support both browsing workflows and entering a creation tool. The app used Next.js App Router routes for areas such as workflow discovery, user spaces, and the canvas. I built interfaces for those areas and integrated the existing APIs. The service boundary mattered because the UI presents what the user can work with, while image generation and model execution run in the application service or runtime. Keeping these areas separate clarifies ownership, and it creates handoffs where the user needs clear feedback. I would test an upload or workflow request through success and failure before changing that flow.",
        talkingPoints: [
          "Discovery versus creation tools",
          "Frontend and runtime boundary",
          "Feedback at handoffs"
        ],
        followUps: [
          "What would you show during a slow upload?",
          "Which state should survive a return to the workflow listing?"
        ],
        vocabulary: [
          {
            term: "service boundary",
            meaningZh: "服务职责边界"
          },
          {
            term: "workflow execution",
            meaningZh: "工作流执行"
          }
        ],
        needsConfirmation: [
          "确认真实上传错误处理、画布状态保存及接口交互。"
        ],
        star: {
          situation: "Users needed both workflow discovery and online creation tools.",
          task: "Build the frontend experiences and connect them to their services.",
          action: "Implement route-based interfaces and integrate upload, workflow, and user APIs.",
          result: "The app supported browsing, management, and entry into creation tools."
        }
      },
      {
        id: "value",
        zh: {
          question: "怎样判断创作者能否从发现工作流顺利走到使用工具？",
          quickAnswer: "我会选一条具体路径，例如找到合适的工作流并打开对应的创作工具。在每一步观察完成情况、耗时和失败。我也会把导航或上传问题与工作流运行环境中的失败分开。",
          fullAnswer: "这个产品让创作者能在网页里发现工作流、管理自己的内容并打开工具。为了衡量价值，我会选一条目标明确的路径。例如找到适合的工作流、看完详情并进入创作界面。如果其中需要上传，我会看用户能否完成上传，以及他们是否理解遇到的错误。我会按问题发生的环节分类，因为导航、上传和模型执行由不同部分负责。现有页面体现了用户可以做什么，使用与完成数据才能说明这条流程运行得怎么样。",
          talkingPoints: [
            "衡量具体的创作者路径",
            "按环节分类失败",
            "区分前端流程和模型执行"
          ],
          followUps: [
            "你会把漏斗的起点放在哪一步？",
            "你会怎样区分用户困惑和运行环境故障？"
          ]
        },
        explanationEn: "Define measures for the creator journey from discovery to opening a tool. Diagnose frontend issues separately from service failures.",
        needsConfirmationEn: [
          "Confirm frontend usage data, runtime failure categories, and feedback from creators."
        ],
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you check whether creators could get from workflow discovery to using a tool?",
        explanationZh: "围绕创作者从发现到进入工具的任务提出指标，并说明服务问题与前端分开排查。",
        quickAnswer: "I would start with one journey, such as finding a relevant workflow and opening the associated creation tool. I would check completion, time, and failures at each step. I would also separate navigation or upload problems from failures inside the workflow runtime.",
        fullAnswer: "The product gave creators a way to discover workflows, manage their own items, and open tools from the web app. To measure the benefit, I would choose a journey with a clear goal. One example is finding a relevant workflow, reviewing its details, and getting to the creation interface. If that task needs an upload, I would track whether the user completes it and understands any errors. I would group failures by where they happen, because navigation, upload, and model execution have different owners. The existing pages establish what users could do. Usage and completion data would show how well it worked.",
        talkingPoints: [
          "Measure a specific creator journey",
          "Classify step failures",
          "Separate frontend success and execution"
        ],
        followUps: [
          "Where would you start the funnel?",
          "How would you distinguish confusion from a runtime failure?"
        ],
        vocabulary: [
          {
            term: "creator journey",
            meaningZh: "创作者使用路径"
          },
          {
            term: "completion funnel",
            meaningZh: "流程完成漏斗"
          }
        ],
        needsConfirmation: [
          "确认前端使用数据、运行失败分类和创作者反馈。"
        ]
      }
    ]
  }
] satisfies KaratProject[];
