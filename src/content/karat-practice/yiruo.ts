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
